function validateForm() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
//reset previous messages
    document.getElementById("usernameError").innerHTML = " ";
    document.getElementById("passwordError").innerHTML = " ";
    document.getElementById("emailError").innerHTML = " "; 
    let valid = true;
    //username validation
    let userPattern = /^[a-zA-Z][a-zA-Z0-9_.]{7,}$/;
    if(!userPattern.test(username)){
        document.getElementById("usernameError").innerHTML = "Username must start with alphabets and have minimum 7 characters";
        valid = false;
    }
    let passwordPattern =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if(!passwordPattern.test(password)){
        document.getElementById("passwordError").innerHTML = "Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character";
        valid = false;
    }
    //email validation
    let emailPattern=/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z0-9]{2,}$/i;
    if(!emailPattern.test(email)){
        document.getElementById("emailError").innerHTML = "Please enter a valid email address";
        valid = false;
    }
    //Final Result
    if(valid){
        document.getElementById("result").innerHTML = "Registration successfully!";
        document.getElementById("result").className = "success";
}
}