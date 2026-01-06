# PowerShell Race Condition Test Script
Write-Host "Testing Race Conditions in Seat Booking" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

# Test 1: 5 concurrent requests for the same seat
Write-Host "`nTest 1: 5 concurrent requests for seat ID 1" -ForegroundColor Yellow

$jobs = @()
for ($i = 1; $i -le 5; $i++) {
    $job = Start-Job -ScriptBlock {
        param($requestId)
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:3000/api/book/1" -Method POST -UseBasicParsing
            return @{
                RequestId = $requestId
                StatusCode = $response.StatusCode
                Content = $response.Content
                Success = $true
            }
        }
        catch {
            return @{
                RequestId = $requestId
                StatusCode = $_.Exception.Response.StatusCode.Value__
                Content = $_.Exception.Message
                Success = $false
            }
        }
    } -ArgumentList $i
    $jobs += $job
}

# Wait for all jobs to complete
$results = $jobs | Wait-Job | Receive-Job
$jobs | Remove-Job

Write-Host "`nResults:" -ForegroundColor White
$successCount = 0
foreach ($result in $results) {
    if ($result.StatusCode -eq 200) {
        Write-Host "SUCCESS Request $($result.RequestId): $($result.Content)" -ForegroundColor Green
        $successCount++
    } else {
        Write-Host "FAILED Request $($result.RequestId): Status $($result.StatusCode)" -ForegroundColor Red
    }
}

Write-Host "`nSummary: $successCount successful bookings out of 5 attempts" -ForegroundColor Cyan

if ($successCount -eq 1) {
    Write-Host "GOOD: Only 1 booking succeeded (no race condition)" -ForegroundColor Green
} elseif ($successCount -gt 1) {
    Write-Host "RACE CONDITION DETECTED: Multiple bookings succeeded!" -ForegroundColor Red
} else {
    Write-Host "No bookings succeeded - check server status" -ForegroundColor Yellow
}

Write-Host "`nRace condition testing complete!" -ForegroundColor Magenta
