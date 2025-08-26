// Login Button Functionality
document.getElementById("login-btn").addEventListener("click", function (e) {
    e.preventDefault();
    const dummyMobileNumber = 12345678910;
    const dummyPin = 1234;

    const userMobileNumber = parseInt(document.getElementById("user-mobile-number").value);
    const userPin = parseInt(document.getElementById("user-pin").value);

    if (userMobileNumber === dummyMobileNumber && userPin === dummyPin) {
        window.location.href = "./home.html"
    }
})