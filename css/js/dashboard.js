document.addEventListener("DOMContentLoaded", () => {


    const welcomeMessage = document.getElementById("welcomeMessage");
    const logoutBth = document.getElementById("logoutBth");

    const currentUser =JSON.parse(localStorage.getItem("currentUser"));



    if (!currentUser) {
        window.location.href = "login.html";
    }
    welcomeMessage.textContent = `Добро пожаловать,  ${currentUser.firstName} ${currentUser.lastName}!`


    logoutBth.addEventListener("click", () => {
        localStorage.removeItem("currentUser");

        window.location.href = "index.html";
    })

})