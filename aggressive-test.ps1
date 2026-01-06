# More aggressive race condition test
Write-Host "AGGRESSIVE Race Condition Test - 10 simultaneous requests" -ForegroundColor Red

$jobs = @()
$seatId = 2  # Use seat 2 which should be available

# Start 10 jobs as quickly as possible
for ($i = 1; $i -le 10; $i++) {
    $job = Start-Job -ScriptBlock {
        param($requestId, $seat)
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:3000/api/book/$seat" -Method POST -UseBasicParsing
            return @{
                RequestId = $requestId
                StatusCode = $response.StatusCode
                Content = $response.Content
            }
        }
        catch {
            return @{
                RequestId = $requestId  
                StatusCode = $_.Exception.Response.StatusCode.Value__
                Error = $_.Exception.Message
            }
        }
    } -ArgumentList $i, $seatId
    $jobs += $job
}

# Collect results
$results = $jobs | Wait-Job | Receive-Job
$jobs | Remove-Job

Write-Host "Results for Seat $seatId`:" -ForegroundColor Yellow
$successCount = 0
foreach ($result in $results) {
    if ($result.StatusCode -eq 200) {
        Write-Host "SUCCESS $($result.RequestId): $($result.Content)" -ForegroundColor Green
        $successCount++
    } else {
        Write-Host "FAILED $($result.RequestId): Status $($result.StatusCode)" -ForegroundColor Red
    }
}

Write-Host "`nFINAL RESULT: $successCount successes out of 10 attempts" -ForegroundColor Cyan

if ($successCount -eq 1) {
    Write-Host "EXCELLENT: No race condition - only 1 booking succeeded" -ForegroundColor Green
} elseif ($successCount -gt 1) {
    Write-Host "RACE CONDITION FOUND: $successCount bookings succeeded for same seat!" -ForegroundColor Red
} else {
    Write-Host "ERROR: No bookings succeeded" -ForegroundColor Yellow
}
