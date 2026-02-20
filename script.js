let firstNameInput = document.getElementById("first-name");
let lastNameInput = document.getElementById("last-name");
let emailInput = document.getElementById("email");
let enquiryInput = document.getElementById("enquiry");
let supportInput = document.getElementById("support");


let submitButton = document.getElementById("submit");
submitButton.addEventListener("click", metod);

function metod() {
    if (firstNameInput.value === "") {

    }


}


let p = document.createElement("p");
p.textContent = "გთხოვთ შეიყვანოთ სახელი";
document.getElementById("firstNameInput").appendChild(p);
firstNameInput.style.color = "red";
firstNameInput.style.borderColor = "red";