# PowerShell script to fix port 4000 already in use issue

Write-Host "Checking for processes using port 4000..." -ForegroundColor Yellow

# Find process using port 4000
$process = Get-NetTCPConnection -LocalPort 4000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -First 1

if ($process) {
    Write-Host "Found process $process using port 4000" -ForegroundColor Red
    $processInfo = Get-Process -Id $process -ErrorAction SilentlyContinue
    
    if ($processInfo) {
        Write-Host "Process Name: $($processInfo.ProcessName)" -ForegroundColor Cyan
        Write-Host "Process ID: $process" -ForegroundColor Cyan
        
        $confirm = Read-Host "Do you want to kill this process? (Y/N)"
        if ($confirm -eq 'Y' -or $confirm -eq 'y') {
            Stop-Process -Id $process -Force
            Write-Host "Process $process has been stopped." -ForegroundColor Green
            Write-Host "Port 4000 is now free. You can start your server." -ForegroundColor Green
        } else {
            Write-Host "Process not stopped. Please stop it manually or use a different port." -ForegroundColor Yellow
        }
    }
} else {
    Write-Host "Port 4000 is free. No process found using it." -ForegroundColor Green
}

Write-Host "`nTo start the server, run: npm start" -ForegroundColor Cyan

