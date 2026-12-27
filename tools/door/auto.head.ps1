<# goes in front of the gym program when Windows runs it #>
$auto=1;$here=$PSScriptRoot;$log=Join-Path $here 'log.txt';
Add-Type -AssemblyName System.Security;
function Key($n){[Text.Encoding]::UTF8.GetString([Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes((Join-Path $here "$n.key")),$null,'LocalMachine'))};
function Note($t){try{if((Test-Path $log) -and (Get-Item $log).Length -gt 300KB){$old=Get-Content $log -Tail 500;Set-Content $log $old -Encoding UTF8};Add-Content $log "$(Get-Date -f s)  $t" -Encoding UTF8}catch{}};
