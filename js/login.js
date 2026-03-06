document.getElementById("login-btn").addEventListener("click", function () {
    const InputNum = document.getElementById("login-num");
    const mobileNum = InputNum.value;
    // console.log(mobileNum)
    const inputPass = document.getElementById("login-pass");
    const pass = inputPass.value;
    // console.log(pass)
    if (mobileNum === "01778800846" && pass === "1234") {
        alert("login successfully !");
        window.location.assign("/home.html");
    }
    else {
        alert("Incorrect value!");
        return
    }
})