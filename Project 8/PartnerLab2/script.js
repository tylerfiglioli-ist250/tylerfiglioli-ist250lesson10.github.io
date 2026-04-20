function updateUser() {
    document.getElementById("helloOutput").innerHTML = "Hello, " + document.getElementById("name").value + "!";
    document.getElementById("messageOutput").innerHTML = "Your message is: " + document.getElementById("message").value;
    document.getElementById("body").style.backgroundColor = document.getElementById("color").value;
}
