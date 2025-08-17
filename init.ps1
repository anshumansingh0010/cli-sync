function Show-Welcome {
    Write-Host "Welcome to your shared VS Code PowerShell!" -ForegroundColor Green;
}
function prompt {
    $last = (Get-History -Count 1).CommandLine;
    Add-Content -Path "C:\Users\Anshuman Singh\Downloads\command.txt" -Value $last;
    return "I'm ready> ";
 }

Show-Welcome
prompt