<# Root Strength: makes the gym program start with Windows. pack.py puts gym.src.ps1 inside this and makes auto.txt, one line for an administrator PowerShell window.
   It copies the two saved keys into a folder only Windows itself and administrators can open, locked to this computer, and adds a scheduled task named Root Strength Gym.
   The task starts when the computer turns on, before anybody signs in, and is started again if it ever stops.
   To remove it: Unregister-ScheduledTask 'Root Strength Gym' #>
&{
$ErrorActionPreference='Stop';
try{
if(-not([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]'Administrator')){throw 'This window is not an administrator window. Right-click PowerShell, pick Run as administrator, and paste the line there.'};
Add-Type -AssemblyName System.Security;
$d=Join-Path $env:ProgramData 'RootStrength';$task='Root Strength Gym';
$keys=@{};
foreach($n in 'unifi','gympc'){
$f=Join-Path $env:LOCALAPPDATA "root-strength-$n.txt";
if(-not(Test-Path $f)){throw 'The saved keys are not on this Windows account. Send Claude this message.'};
$keys[$n]=[pscredential]::new('x',(Get-Content $f|ConvertTo-SecureString)).GetNetworkCredential().Password.Trim()
};
if(Get-ScheduledTask -TaskName $task -ErrorAction SilentlyContinue){Stop-ScheduledTask -TaskName $task;Unregister-ScheduledTask -TaskName $task -Confirm:$false;Start-Sleep 2};
$null=New-Item -ItemType Directory -Force $d;
$null=icacls.exe $d /inheritance:r /grant:r '*S-1-5-18:(OI)(CI)F' '*S-1-5-32-544:(OI)(CI)F';
if($LASTEXITCODE){throw 'Windows did not let me lock the folder.'};
foreach($n in 'unifi','gympc'){[IO.File]::WriteAllBytes((Join-Path $d "$n.key"),[Security.Cryptography.ProtectedData]::Protect([Text.Encoding]::UTF8.GetBytes($keys[$n]),$null,'LocalMachine'))};
$keys=$null;
$log=Join-Path $d 'log.txt';if(Test-Path $log){Remove-Item $log};
$run=Join-Path $d 'gym.ps1';
Set-Content $run -Encoding ASCII -Value '@@PROGRAM@@';
$a=New-ScheduledTaskAction -Execute "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe" -Argument "-NoProfile -NonInteractive -ExecutionPolicy RemoteSigned -File `"$run`"";
$t=@((New-ScheduledTaskTrigger -AtStartup),(New-ScheduledTaskTrigger -Once -At (Get-Date) -RepetitionInterval (New-TimeSpan -Minutes 5)));
$s=New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit ([TimeSpan]::Zero);
$p=New-ScheduledTaskPrincipal -UserId 'S-1-5-18' -LogonType ServiceAccount -RunLevel Highest;
$null=Register-ScheduledTask -TaskName $task -Action $a -Trigger $t -Settings $s -Principal $p -Description 'Makes the Root Strength doors follow the bookings.';
Start-ScheduledTask -TaskName $task;
powercfg.exe /change standby-timeout-ac 0;
powercfg.exe /change hibernate-timeout-ac 0;
Write-Host 'Starting. This takes up to a minute...';
$ok=$false;foreach($i in 1..60){Start-Sleep 1;if((Test-Path $log) -and (Select-String -Path $log -Pattern 'CONNECTED' -Quiet)){$ok=$true;break}};
if($ok){Write-Host 'DONE. The gym program is running and starts by itself with Windows. You can close this window.' -ForegroundColor Green}
else{Write-Host 'NOT CONNECTED YET. Send Claude these lines:' -ForegroundColor Yellow;if(Test-Path $log){Get-Content $log -Tail 8}else{Write-Host "No log. Task says $((Get-ScheduledTaskInfo -TaskName $task).LastTaskResult)"}}
}catch{Write-Host "STOPPED: $($_.Exception.Message)" -ForegroundColor Yellow}
}
