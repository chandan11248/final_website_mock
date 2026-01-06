// Nepal NID Mock Website - Script

document.addEventListener('DOMContentLoaded', function () {
    const mobileForm = document.getElementById('mobileForm');
    const mobileInput = document.getElementById('mobileNumber');

    // Only allow numeric input
    mobileInput.addEventListener('input', function (e) {
        this.value = this.value.replace(/[^0-9]/g, '');
    });

    // Handle form submission
    mobileForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const mobileNumber = mobileInput.value.trim();

        // Validate mobile number (Nepal mobile numbers are 10 digits starting with 98 or 97)
        if (mobileNumber.length !== 10) {
            alert('Please enter a valid 10-digit mobile number');
            return;
        }

        if (!mobileNumber.startsWith('98') && !mobileNumber.startsWith('97')) {
            alert('Please enter a valid Nepal mobile number (starting with 98 or 97)');
            return;
        }

        // Store mobile number for next page
        localStorage.setItem('nid_mobile', mobileNumber);

        // Navigate to OTP verification page
        window.location.href = 'otp.html';
    });
});
