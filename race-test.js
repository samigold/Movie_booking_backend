// Race condition test script
// This will simulate multiple users trying to book the same seat simultaneously

const testRaceConditions = async () => {
    const baseUrl = 'http://localhost:3000/api';
    
    console.log('🧪 Testing Race Conditions in Seat Booking');
    console.log('==========================================');

    // Test 1: Multiple requests for the same seat
    console.log('\n📍 Test 1: 5 concurrent requests for seat ID 1');
    
    const promises1 = [];
    for (let i = 0; i < 5; i++) {
        const promise = fetch(`${baseUrl}/book/1`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => ({ 
            request: i + 1, 
            success: response.status === 200,
            message: data.message,
            status: response.status
        }))
        .catch(error => ({ 
            request: i + 1, 
            success: false, 
            error: error.message 
        }));
        
        promises1.push(promise);
    }

    try {
        const results1 = await Promise.all(promises1);
        
        console.log('\nResults:');
        results1.forEach(result => {
            const status = result.success ? '✅' : '❌';
            console.log(`${status} Request ${result.request}: ${result.message || result.error}`);
        });

        const successCount = results1.filter(r => r.success).length;
        console.log(`\n📊 Summary: ${successCount} successful bookings out of 5 attempts`);
        
        if (successCount === 1) {
            console.log('🎉 GOOD: Only 1 booking succeeded (no race condition)');
        } else if (successCount > 1) {
            console.log('⚠️  RACE CONDITION DETECTED: Multiple bookings succeeded for same seat!');
        }

    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }

    // Test 2: Different seats - should all succeed
    console.log('\n📍 Test 2: Concurrent requests for different seats (2, 3, 4, 5)');
    
    const promises2 = [];
    for (let seatId = 2; seatId <= 5; seatId++) {
        const promise = fetch(`${baseUrl}/book/${seatId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => ({ 
            seatId, 
            success: response.status === 200,
            message: data.message 
        }));
        
        promises2.push(promise);
    }

    try {
        const results2 = await Promise.all(promises2);
        
        console.log('\nResults:');
        results2.forEach(result => {
            const status = result.success ? '✅' : '❌';
            console.log(`${status} Seat ${result.seatId}: ${result.message}`);
        });

        const successCount2 = results2.filter(r => r.success).length;
        console.log(`\n📊 Summary: ${successCount2} successful bookings out of 4 attempts`);

    } catch (error) {
        console.error('❌ Test 2 failed:', error.message);
    }

    // Test 3: Check final state
    console.log('\n📍 Test 3: Checking available seats after tests');
    
    try {
        const response = await fetch(`${baseUrl}/available-seats`);
        const availableSeats = await response.json();
        console.log('Available seats:', availableSeats);
    } catch (error) {
        console.log('Could not fetch available seats (endpoint might not exist)');
    }
};

// Check if we're in a browser or Node.js environment
if (typeof window === 'undefined') {
    // Node.js environment - need to install node-fetch
    console.log('To run this in Node.js, first install node-fetch:');
    console.log('npm install node-fetch');
    console.log('Then uncomment the import below and run with: node race-test.js');
    // const fetch = require('node-fetch');
} else {
    // Browser environment
    console.log('Run this in browser console or save as HTML file');
}

// Export for use
if (typeof module !== 'undefined') {
    module.exports = { testRaceConditions };
}

// Auto-run if called directly
if (typeof window !== 'undefined' || require.main === module) {
    testRaceConditions();
}
