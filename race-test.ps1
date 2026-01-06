# PowerShell Race Condition Test Script
# Tests concurrent booking requests to detect race conditions

Write-Host "🧪 Testing Race Conditions in Seat Booking" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# Test 1: 5 concurrent requests for the same seat
Write-Host "`n📍 Test 1: 5 concurrent requests for seat ID 1" -ForegroundColor Yellow

$jobs = @()
$startTime = Get-Date

# Start 5 background jobs simultaneously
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

# Wait for all jobs to complete and collect results
$results = $jobs | Wait-Job | Receive-Job
$jobs | Remove-Job

Write-Host "`nResults:" -ForegroundColor White
$successCount = 0
foreach ($result in $results) {
    if ($result.StatusCode -eq 200) {
        Write-Host "✅ Request $($result.RequestId): SUCCESS - $($result.Content)" -ForegroundColor Green
        $successCount++
    } else {
        Write-Host "❌ Request $($result.RequestId): FAILED - Status $($result.StatusCode)" -ForegroundColor Red
    }
}

$endTime = Get-Date
$duration = ($endTime - $startTime).TotalMilliseconds

Write-Host "`n📊 Summary: $successCount successful bookings out of 5 attempts" -ForegroundColor Cyan
Write-Host "⏱️  Total time: $([math]::Round($duration, 2))ms" -ForegroundColor Gray

if ($successCount -eq 1) {
    Write-Host "🎉 GOOD: Only 1 booking succeeded (no race condition detected)" -ForegroundColor Green
} elseif ($successCount -gt 1) {
    Write-Host "⚠️  RACE CONDITION DETECTED: $successCount bookings succeeded for the same seat!" -ForegroundColor Red
} else {
    Write-Host "🤔 No bookings succeeded - server might be down or seat already booked" -ForegroundColor Yellow
}

# Test 2: Reset and try again with a different seat
Write-Host "`n📍 Test 2: 5 concurrent requests for seat ID 3" -ForegroundColor Yellow

$jobs2 = @()
$startTime2 = Get-Date

for ($i = 1; $i -le 5; $i++) {
    $job = Start-Job -ScriptBlock {
        param($requestId)
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:3000/api/book/3" -Method POST -UseBasicParsing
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
    $jobs2 += $job
}

$results2 = $jobs2 | Wait-Job | Receive-Job
$jobs2 | Remove-Job

Write-Host "`nResults:" -ForegroundColor White
$successCount2 = 0
foreach ($result in $results2) {
    if ($result.StatusCode -eq 200) {
        Write-Host "✅ Request $($result.RequestId): SUCCESS - $($result.Content)" -ForegroundColor Green
        $successCount2++
    } else {
        Write-Host "❌ Request $($result.RequestId): FAILED - Status $($result.StatusCode)" -ForegroundColor Red
    }
}

$endTime2 = Get-Date
$duration2 = ($endTime2 - $startTime2).TotalMilliseconds

Write-Host "`n📊 Summary: $successCount2 successful bookings out of 5 attempts" -ForegroundColor Cyan
Write-Host "⏱️  Total time: $([math]::Round($duration2, 2))ms" -ForegroundColor Gray

Write-Host "`n🏁 Race condition testing complete!" -ForegroundColor Magenta
