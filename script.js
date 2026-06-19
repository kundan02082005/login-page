const form =
document.getElementById("registerForm");

const email =
document.getElementById("email");

const password =
document.getElementById("password");

const confirmPassword =
document.getElementById("confirmPassword");

form.addEventListener(
"submit",
function(e){

e.preventDefault();

validateForm();

}
);

function validateForm(){

clearErrors();

let isValid = true;

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(
!emailPattern.test(email.value)
){

document.getElementById(
"emailError"
).innerText =
"Enter valid email";

isValid = false;

}

const passwordPattern =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

if(
!passwordPattern.test(
password.value
)
){

document.getElementById(
"passwordError"
).innerText =
"Password must contain uppercase, lowercase and number";

isValid = false;

}

if(
password.value !==
confirmPassword.value
){

document.getElementById(
"confirmError"
).innerText =
"Passwords do not match";

isValid = false;

}

if(isValid){

alert(
"Registration Successful!"
);

form.reset();

}

}

function clearErrors(){

document.getElementById(
"emailError"
).innerText = "";

document.getElementById(
"passwordError"
).innerText = "";

document.getElementById(
"confirmError"
).innerText = "";

}