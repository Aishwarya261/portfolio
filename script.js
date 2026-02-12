function toggleDarkMode(){
document.body.classList.toggle("dark");
}

function addProject(){
let name=document.getElementById("projectName").value;
let desc=document.getElementById("projectDesc").value;

if(name==="" || desc===""){
alert("Please fill both fields");
return;
}

let li=document.createElement("li");
li.innerHTML="<strong>"+name+"</strong><br>"+desc+
"<br><button onclick='this.parentElement.remove()'>Delete</button>";

document.getElementById("projectList").appendChild(li);

document.getElementById("projectName").value="";
document.getElementById("projectDesc").value="";
}

function sendEmail(e){}
e.preventDefault();

emailjs.send("service_lga7mqd", "__ejs-test-mail-service__", {
    from_name: document.getElementById("name").value,
    from_email: document.getElementById("email").value,
    message: document.getElementById("message").value
})
.then(function() {
    alert("Message Sent Successfully!");
})
.catch(function() {
    alert("Failed to send message.");
});