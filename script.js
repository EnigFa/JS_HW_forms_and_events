var form = document.getElementById("userForm");
var firstName = document.getElementById("firstName");
var lastName = document.getElementById("lastName");
var email = document.getElementById("email");
var password = document.getElementById("password");
var birthDate = document.getElementById("birthDate");
var phone = document.getElementById("phone");
var country = document.getElementById("country");
var male = document.getElementById("male");
var female = document.getElementById("female");
var comment = document.getElementById("comment");
var agree = document.getElementById("agree");
var message = document.getElementById("message");
var skills = document.querySelectorAll(".skill");
var skillsBlock = document.getElementById("skillsBlock");
var agreeBlock = document.getElementById("agreeBlock");

var users = [];

country.value = "Німеччина";
male.checked = true;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  firstName.classList.remove("error");
  lastName.classList.remove("error");
  email.classList.remove("error");
  password.classList.remove("error");
  birthDate.classList.remove("error");
  phone.classList.remove("error");
  country.classList.remove("error");
  comment.classList.remove("error");
  skillsBlock.classList.remove("error");
  agreeBlock.classList.remove("error");
  message.innerText = "";

  var isValid = true;

  var firstNameValue = firstName.value.trim();
  var lastNameValue = lastName.value.trim();
  var emailValue = email.value.trim();
  var passwordValue = password.value;
  var birthDateValue = birthDate.value;
  var phoneValue = phone.value.trim();
  var commentValue = comment.value.trim();

  if (firstNameValue.length < 2 || /\d/.test(firstNameValue)) {
    firstName.classList.add("error");
    isValid = false;
  }

  if (lastNameValue.length < 2 || /\d/.test(lastNameValue)) {
    lastName.classList.add("error");
    isValid = false;
  }

  if (
    emailValue == "" ||
    emailValue.indexOf("@") == -1 ||
    emailValue.indexOf(".") == -1
  ) {
    email.classList.add("error");
    isValid = false;
  }

  if (passwordValue.length < 5 || passwordValue.indexOf(" ") != -1) {
    password.classList.add("error");
    isValid = false;
  }

  if (birthDateValue == "") {
    birthDate.classList.add("error");
    isValid = false;
  }

  if (/^\+380\d{9}$/.test(phoneValue) == false) {
    phone.classList.add("error");
    isValid = false;
  }

  var skillsCount = 0;
  var userSkills = [];

  for (var i = 0; i < skills.length; i++) {
    if (skills[i].checked) {
      skillsCount++;
      userSkills.push(skills[i].value);
    }
  }

  if (skillsCount < 2) {
    skillsBlock.classList.add("error");
    isValid = false;
  }

  if (commentValue.length < 10 || commentValue.length > 150) {
    comment.classList.add("error");
    isValid = false;
  }

  if (agree.checked == false) {
    agreeBlock.classList.add("error");
    isValid = false;
  }

  if (isValid) {
    var gender = "";

    if (male.checked) {
      gender = male.value;
    }

    if (female.checked) {
      gender = female.value;
    }

    var user = {
      firstName: firstNameValue,
      lastName: lastNameValue,
      email: emailValue,
      password: passwordValue,
      birthDate: birthDateValue,
      phone: phoneValue,
      country: country.value,
      gender: gender,
      skills: userSkills,
      comment: commentValue,
      agree: agree.checked,
    };

    users.push(user);
    console.log(users);
    message.innerText = "Все заповнено вірно";
    form.reset();
    country.value = "Німеччина";
    male.checked = true;
  }
});
