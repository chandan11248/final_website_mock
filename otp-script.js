// Nepal NID Mock Website - OTP Script

document.addEventListener('DOMContentLoaded', function () {
    const otpBoxes = document.querySelectorAll('.otp-box');
    const resendLink = document.getElementById('resendLink');

    // Auto-focus first box
    otpBoxes[0].focus();

    // Handle OTP input
    otpBoxes.forEach((box, index) => {
        // Only allow numeric input
        box.addEventListener('input', function (e) {
            this.value = this.value.replace(/[^0-9]/g, '');

            // Auto-move to next box
            if (this.value.length === 1 && index < otpBoxes.length - 1) {
                otpBoxes[index + 1].focus();
            }

            // No longer auto-navigate when complete
            // User must press Enter to navigate
        });

        // Handle backspace and Enter key
        box.addEventListener('keydown', function (e) {
            if (e.key === 'Backspace' && this.value === '' && index > 0) {
                otpBoxes[index - 1].focus();
            }

            // Handle Enter key press
            if (e.key === 'Enter') {
                e.preventDefault();
                verifyAndNavigate();
            }
        });

        // Handle paste
        box.addEventListener('paste', function (e) {
            e.preventDefault();
            const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '');

            for (let i = 0; i < Math.min(pastedData.length, otpBoxes.length); i++) {
                otpBoxes[i].value = pastedData[i];
            }

            // Focus last filled box or first empty
            const lastIndex = Math.min(pastedData.length - 1, otpBoxes.length - 1);
            otpBoxes[lastIndex].focus();
        });
    });

    // Verify OTP and navigate to dashboard
    function verifyAndNavigate() {
        const otp = Array.from(otpBoxes).map(box => box.value).join('');

        if (otp.length === 4) {
            // Store OTP and navigate to dashboard
            localStorage.setItem('nid_otp', otp);

            // Navigate to dashboard page
            window.location.href = 'dashboard.html';
        } else {
            // Show error if OTP is incomplete
            alert('Please enter complete 4-digit OTP code.');
        }
    }

    // Handle resend link
    resendLink.addEventListener('click', function (e) {
        e.preventDefault();
        alert('Verification code resent to your mobile number.');
    });
});
