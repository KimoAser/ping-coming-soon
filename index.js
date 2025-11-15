const emailEntered = document.querySelector(".email-address")
const submitEmail = document.querySelector(".submit")
const errorEmail = document.querySelector(".error")
const successEmail = document.querySelector(".success")

submitEmail.addEventListener("click", function(){
    const email = emailEntered.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!validEmail.test(email)){
        errorEmail.style.display = "block";
        successEmail.style.display = "none";
        emailEntered.style.borderColor = "red";
        return
    }
    else {
        successEmail.style.display = "block";
        errorEmail.style.display = "none";
        emailEntered.style.borderColor = "#00FF00";
        return
    }
})