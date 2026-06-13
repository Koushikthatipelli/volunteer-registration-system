const form = document.getElementById("volunteerForm");
const successMessage = document.getElementById("success-message");
const counter = document.getElementById("count");
const themeToggle = document.getElementById("theme-toggle");

/* Registration Counter */

let registrations =
JSON.parse(localStorage.getItem("registrations")) || [];

counter.innerText = registrations.length;

/* Form Submit */

form.addEventListener("submit", function(e){

```
e.preventDefault();

const volunteer = {

    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    city: document.getElementById("city").value,
    skills: document.getElementById("skills").value,
    availability: document.getElementById("availability").value,
    reason: document.getElementById("reason").value

};

registrations.push(volunteer);

localStorage.setItem(
    "registrations",
    JSON.stringify(registrations)
);

counter.innerText = registrations.length;

successMessage.style.display = "block";

form.reset();

successMessage.scrollIntoView({
    behavior:"smooth"
});
```

});

/* Dark Mode */

themeToggle.addEventListener("click", () => {

```
document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

    themeToggle.textContent = "☀️";

}else{

    themeToggle.textContent = "🌙";

}
```

});
