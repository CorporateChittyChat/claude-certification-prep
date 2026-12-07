# Stores your Resend API key on the certprep-pulse Worker, then sends today's dashboard so far to hello@cardzo.co.in.
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File "<repo>\pulse\set-resend-key.ps1"
# The key is typed hidden and goes straight to Cloudflare; it is not written to disk or shown.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$secure = Read-Host "Paste your Resend API key (re_...)" -AsSecureString
$key = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure))
if (-not $key.StartsWith("re_")) { throw "That does not look like a Resend key (it should start with re_)." }
$key | npx --yes wrangler@4.171.1 secret put RESEND_API_KEY
$key = $null

if (-not (Test-Path ".report-key")) { Write-Host "Key stored. No .report-key here, so no test email was sent; the first report goes at 08:00 India time."; exit 0 }
$reportKey = (Get-Content ".report-key" -Raw).Trim()
$today = (Get-Date).ToUniversalTime().ToString("yyyy-MM-dd")
Start-Sleep -Seconds 5
$r = Invoke-RestMethod -Method Post -Uri "https://certprep-pulse.sandhya-gunturi88.workers.dev/send?day=$today" -Headers @{ Authorization = "Bearer $reportKey" }
Write-Host "Test email for $today (so far): $($r.result)$($r.error)"
Write-Host "From now on the dashboard for the day before arrives every morning at 08:00 India time."
