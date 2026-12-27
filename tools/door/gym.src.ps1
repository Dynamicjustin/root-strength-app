<# Root Strength gym program. Readable copy; tools/door/pack.py makes the one-line version to paste into PowerShell.
   Every 2 seconds it asks the members server what each fob may do right now and makes UniFi Access match. The server decides, this only carries it out.
   A pass is a UniFi "visitor" named RS with a start, an end, its doors and the member's fob. It ends by itself if this program or the PC stops.
   The UniFi key stays on this computer, locked to this Windows user. #>
$ErrorActionPreference='Stop';
$b='https://192.168.1.138:12445/api/v1/developer';
$w='https://root-strength-members.dynamicjustin.workers.dev';
$dir=$env:LOCALAPPDATA;
function Ask($name,$text){
$f=Join-Path $dir "root-strength-$name.txt";
$s=Read-Host $text -AsSecureString;
if($s.Length){$s|ConvertFrom-SecureString|Set-Content $f}elseif(Test-Path $f){$s=Get-Content $f|ConvertTo-SecureString}else{throw "Nothing saved yet. $text"};
[pscredential]::new('x',$s).GetNetworkCredential().Password.Trim()
};
function Send($u,$t,$m,$j,$o){
$c=@("header=`"Authorization: Bearer $t`"",'header="Content-Type: application/json"');
if($j){$c+="data=`"$($j.Replace('\','\\').Replace('"','\"'))`""};
$r=-join($c|curl.exe $o -X $m -K - $u);
if(-not $r){throw 'no answer'};
$r|ConvertFrom-Json
};
function Door($m,$p,$j){$r=Send "$b$p" $k $m $j '-gskm15';if($r.code -ne 'SUCCESS'){throw "UniFi $m $(($p -split '[/?]')[1]) $($r.code)"};$r.data};
function Web($p,$o){Send "$w$p" $g 'POST' (ConvertTo-Json $o -Compress -Depth 5) '-sm15'};
function Cards{Door GET '/credentials/nfc_cards/tokens?page_num=1&page_size=200'|%{$_}|?{$_.token}};
function Say($t){if($auto){Note $t}else{Write-Host "$(Get-Date -f T)  $t"}};
function Bad($x){if($x -ne $st.last){Say "PROBLEM $x"};$st.last=$st.err=$x};
function Drop($m){$null=Door DELETE "/visitors/$($have[$m].id)?is_force=true";$have.Remove($m)};
$k=$g='';$have=@{};$gone=@{};$st=@{err='';last=''};$off=$false;
try{
if($auto){$k=Key 'unifi';$g=Key 'gympc'}else{
$k=Ask 'unifi' 'Paste the UniFi key (or press Enter to use the saved one)';
$f=Join-Path $dir 'root-strength-gympc.txt';
$c=(Read-Host 'Gym computer code from your Members page (or press Enter if already connected)') -replace '\D','';
if($c){$r=Send "$w/g/link" 'x' 'POST' "{`"code`":`"$c`"}" '-sm15';if(-not $r.token){throw $r.error};ConvertTo-SecureString $r.token -AsPlainText -Force|ConvertFrom-SecureString|Set-Content $f};
if(-not(Test-Path $f)){throw 'Not connected yet. Get a code from your Members page.'};
$g=[pscredential]::new('x',(Get-Content $f|ConvertTo-SecureString)).GetNetworkCredential().Password
};
foreach($v in @(Door GET '/visitors?keyword=RS&page_num=1&page_size=200')){if($v.first_name -eq 'RS' -and "$($v.remarks)" -like 'RS:*'){$null=Door DELETE "/visitors/$($v.id)?is_force=true"}};
if($auto){Say 'CONNECTED.'}else{Say 'CONNECTED. Leave this window open. Press Ctrl+C to stop.'};
$sc=$null;$sn=0;$since=0;$told='';$n=0;
while($true){
$ent=@();$ok=$false;$pos=$null;$names=@();
try{
$ds=@(Door GET '/doors');
$sa=@($ds|?{$_.name -match 'sauna|treatment'})[0];
$fr=@($ds|?{$_.name -match 'front|entr|main|outside'})[0];
if(-not $fr){$fr=@($ds|?{$_.id -ne $sa.id})[0]};
$id=@{};if($fr){$id.front=$fr.id;$names+='front'};if($sa){$id.sauna=$sa.id;$names+='sauna';$pos=$sa.door_position_status};
if($told -ne "$names"){$told="$names";Say "Front door: $(if($fr){$fr.name}else{'not found'}).  Sauna door: $(if($sa){$sa.name}else{'not found yet'})."};
if($sa -and $sn -and $n%3 -eq 0){
$u=$sn;if(-not $since){$since=$u-3600};
$l=Door POST '/system/logs?page_num=1&page_size=100' "{`"topic`":`"door_openings`",`"since`":$($since-60),`"until`":$($u+60)}";
foreach($h in @($l.hits)){$e=$h._source;if($e.event.result -eq 'ACCESS' -and "$($e.authentication.credential_provider)" -notmatch 'REMOTE' -and @($e.target|?{$_.id -eq $sa.id}).Count){$a=$e.actor.id;$who=@($have.Keys|?{$have[$_].id -eq $a})[0];if(-not $who){$who=$gone[$a]};$ent+=@{t=$e.event.published;door='sauna';m="$who"}}};
$since=$u;$ok=$true
};
$st.err=''
}catch{Bad "$($_.Exception.Message)"};
$n++;$r=$null;
try{$r=Web '/g/poll' @{doors=$names;sauna=$pos;entries=$ent;checked=$ok;err=$st.err}}catch{};
if(-not $r.now){if($r.status -eq 401 -or $r.error -match 'not connected'){throw $r.error};if(-not $off){$off=$true;Say 'No internet. Fobs already handed over keep working until their booking ends.'};Start-Sleep 5;continue};
$sn=$r.now;if($off){$off=$false;Say 'Back online.'};
$want=@{};foreach($p in @($r.passes)){$want[$p.m]=$p};
foreach($m in @($have.Keys)){$p=$want[$m];if(-not $p -or -not $p.card -or $have[$m].sig -ne "$($p.a) $($p.z) $($p.doors) $($p.card) $($id.sauna)"){try{$nm=$have[$m].n;$gone[$have[$m].id]=$m;Drop $m;if(-not $p){Say "Fob off: $nm"}}catch{Bad "$($_.Exception.Message)"}}};
foreach($p in $want.Values){if($p.card -and -not $have[$p.m]){
try{
$res=@(-split $p.doors|?{$id[$_]}|%{@{id=$id[$_];type='door'}});if(-not $res.Count){continue};
$v=Door POST '/visitors' (ConvertTo-Json @{first_name='RS';last_name=$p.n;remarks="RS:$($p.m)";start_time=$p.a;end_time=$p.z;visit_reason='Others';resources=$res} -Compress -Depth 4);
$have[$p.m]=@{id=$v.id;n=$p.n;sig="$($p.a) $($p.z) $($p.doors) $($p.card) $($id.sauna)"};
try{$null=Door PUT "/visitors/$($v.id)/nfc_cards" "{`"token`":`"$($p.card)`",`"force_add`":true}"}catch{Drop $p.m;throw};
Say "Fob ready: $($p.n), $($p.doors -replace ' ',' and ')"
}catch{Bad "$($_.Exception.Message)"}
}};
if($sc){
try{
$cs=@(Cards);$x=@($cs|?{-not $sc.kn[$_.token]})[0];
if(-not $x){$l=Door POST '/system/logs?page_num=1&page_size=25' "{`"topic`":`"door_openings`",`"since`":$($sc.t),`"until`":$($r.now+60)}";$ids=@($l.hits|%{$_._source}|?{$_.event.result -ne 'ACCESS' -and $_.authentication.credential_provider -match 'NFC' -and $_.authentication.issuer}|%{$_.authentication.issuer});$x=@($cs|?{$_.status -ne 'assigned' -and ($ids -contains $_.alias -or $ids -contains $_.display_id)})[0]};
if($x){$sc.a.card=$x.token;$sc.a.no="$($x.display_id)";$sc.a.ok=1;Say "Fob $($x.display_id) linked."}elseif($r.now -gt $sc.end){$sc.a.msg='no new fob showed up';Say 'PROBLEM no new fob showed up. Tap Link a fob to try again.'};
if($sc.a.ok -or $sc.a.msg){$null=Web '/g/done' $sc.a;$sc=$null}
}catch{Bad "$($_.Exception.Message)"}
};
$j=$r.job;if($j){
$a=@{id=$j.id;ok=0;msg='';card='';no=''};
try{
if($j.kind -eq 'open'){
$p=$want[$j.m];if(-not $p -or (-split $p.doors) -notcontains $j.door -or $r.now -lt $p.a -or $r.now -ge $p.z -or -not $id[$j.door]){throw 'no booking right now'};
$null=Door PUT "/doors/$($id[$j.door])/unlock" '{}';$a.ok=1;Say "Opened $($j.door) for $($p.n)"
}elseif($j.kind -eq 'force'){
if(-not $id[$j.door]){throw 'door not found'};$null=Door PUT "/doors/$($id[$j.door])/unlock" '{}';$a.ok=1;Say "Opened $($j.door) by hand from the app"
}elseif($j.kind -eq 'scan'){
$kn=@{};Cards|%{$kn[$_.token]=1};$sc=@{a=$a;end=$r.now+240;kn=$kn;t=$r.now};$a=$null;
Say 'Ready for the new fob. In UniFi Access: Settings, Card Inventory, Add New, Add NFC Card. Then hold it on the reader.'
}
}catch{$a.msg="$($_.Exception.Message)";Say "PROBLEM $($a.msg)"};
if($a){try{$null=Web '/g/done' $a}catch{}}
};
Start-Sleep -Milliseconds 1800
}
}catch{Say "STOPPED: $($_.Exception.Message)"}finally{
foreach($m in @($have.Keys)){try{Drop $m}catch{}};
$k=$g=$null
}
