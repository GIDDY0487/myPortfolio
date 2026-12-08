<<<<<<< HEAD
const menuEl = document.querySelector(".menu");
const moreEl = document.querySelector(".more");
const closeEl = document.querySelector(".close");
const navEl = document.querySelector(".nav");
const homepageEl = document.querySelector(".home-page");

menuEl.addEventListener('click', function () {
    if (closeEl.style.display === "none") {
        closeEl.style.display = "block";
        moreEl.style.display = "none";
        navEl.style.display = "block";
        homepageEl.style.marginTop = "200px";

    }else{
        closeEl.style.display = "none";
        moreEl.style.display = "block";
        navEl.style.display = "none";
        homepageEl.style.marginTop = "0px";
    }    
})
=======
const menuEl = document.querySelector(".menu");
const moreEl = document.querySelector(".more");
const closeEl = document.querySelector(".close");
const navEl = document.querySelector(".nav");
const homepageEl = document.querySelector(".home-page");

menuEl.addEventListener('click', function () {
    if (closeEl.style.display === "none") {
        closeEl.style.display = "block";
        moreEl.style.display = "none";
        navEl.style.display = "block";
        homepageEl.style.marginTop = "200px";

    }else{
        closeEl.style.display = "none";
        moreEl.style.display = "block";
        navEl.style.display = "none";
        homepageEl.style.marginTop = "0px";
    }    
})

///Grabbing html elements

const hire_me = document.getElementsByClassName("hire-me")[0]

//creating html elements

// const popup = document.createElement("div");
const contact_form = document.createElement("form")
const title = document.createElement("h1")
const nameInputEl = document.createElement("input")
const emailInputEl = document.createElement("input")
const budgetInputEl = document.createElement("input")
const messageInputEl = document.createElement("textarea")
const submitInputEl = document.createElement("input")

//assigning it a class

// popup.className = "popup";

//adding attributes

contact_form.action = "https://formspree.io/f/mrpkbyep"
contact_form.method = "POST"


nameInputEl.placeholder = "Enter your full name";
nameInputEl.type = "text";
nameInputEl.required = true

emailInputEl.type = "email";
emailInputEl.placeholder = "Enter your email"
emailInputEl.required = true

budgetInputEl.type = "number"
budgetInputEl.placeholder = "Enter your budget"
budgetInputEl.required = true


messageInputEl.placeholder = "Project descriptions...."
messageInputEl.required = true

submitInputEl.type = "Submit"

nameInputEl.name = "name";
emailInputEl.name = "email";
budgetInputEl.name = "budget";
messageInputEl.name = "message";

//Adding content

title.textContent = "Let's work together."
submitInputEl.value = "Submit"

//append inputs

contact_form.appendChild(title)
contact_form.appendChild(nameInputEl)
contact_form.appendChild(emailInputEl)
contact_form.appendChild(budgetInputEl)
contact_form.appendChild(messageInputEl)
contact_form.appendChild(submitInputEl)
// popup.appendChild(contact_form);

//hiding form
nameInputEl.style.height = "2.5rem"
emailInputEl.style.height = "2.5rem"
budgetInputEl.style.height = "2.5rem"
messageInputEl.style.height = "5rem"
nameInputEl.style.borderRadius = "0.5rem"
emailInputEl.style.borderRadius = "0.5rem"
budgetInputEl.style.borderRadius = "0.5rem"
messageInputEl.style.borderRadius = "0.5rem"


// document.body.style.display = "flex"
// document.body.style.flexDirection = "column"
// document.body.style.backgroundColor = "darkgrey"
// document.body.style.justifyItems = "center"
// document.body.style.justifyContent = "center"
// document.body.style.alignItems = "center"
// document.body.style.height = "100vh"

nameInputEl.style.padding = "0rem 0.5rem"
emailInputEl.style.padding = "0rem 0.5rem"
budgetInputEl.style.padding = "0rem 0.5rem"
messageInputEl.style.padding = "0.5rem 0.5rem"
messageInputEl.style.borderColor = "#1591DC"
budgetInputEl.style.borderColor = "#1591DC"
emailInputEl.style.borderColor = "#1591DC"
nameInputEl.style.borderColor = "#1591DC"
nameInputEl.style.outline = "none"
submitInputEl.style.width = "20rem"
submitInputEl.style.borderRadius = "1rem"
submitInputEl.style.marginTop = "2rem"
submitInputEl.style.height = "2.5rem"
submitInputEl.style.backgroundColor = "#007bff"
submitInputEl.style.color = "#ffffff"
title.style.color = "#007bff"
contact_form.style.display = "flex";
contact_form.style.backgroundColor = "#ffffff";
contact_form.style.padding = "2rem"
contact_form.style.borderRadius = "1rem"
contact_form.style.flexDirection = "column"
contact_form.style.rowGap = "2rem"
contact_form.style.width = "24rem"
contact_form.style.justifyItems = "center"
contact_form.style.position = "fixed"
contact_form.style.display = "none"

//appending form on the document

document.body.appendChild(contact_form);

//Event

// Open popup
hire_me.addEventListener("click", function() {
    contact_form.style.display = "flex";
});

document.addEventListener("click", function(event) {

    if (!contact_form.contains(event.target) &&
        !hire_me.contains(event.target)) {

        contact_form.style.display = "none";

    }

});
>>>>>>> 8f9371e (Update portfolio structure and design)
