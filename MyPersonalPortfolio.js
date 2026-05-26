function showMessage() {
    alert("Thank you for visiting my portfolio 💖");
}

window.onload = function () {
    alert("Welcome to my Profile");
}

function sendMessage() {

    const form = document.querySelector("form");

    
    form.addEventListener("submit", function (event) {

        
        event.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        

        if (name === "" || email === "" || message === "") {
            alert("Please fill all fields 💕");
        } else {
           
            const formData = {
                name: name,
                email: email,
                message: message,

            };

            
            localStorage.setItem("userMessage", JSON.stringify(formData));

            alert("Message sent successfully  saved  ✨");

            
            form.reset();
        }
    });
}
console.log(localStorage);


JSON.parse(localStorage.getItem("userMessage"));