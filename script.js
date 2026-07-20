// Get existing users from localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];

// Collect user information using prompt()
let fullName = prompt("Enter your Full Name:");
let age = prompt("Enter your Age:");
let city = prompt("Enter your City:");
let profession = prompt("Enter your Profession (Student/Employee):");
let email = prompt("Enter your Email:");
let phone = prompt("Enter your Phone Number:");

// Create an object
let user = {
    fullName: fullName,
    age: age,
    city: city,
    profession: profession,
    email: email,
    phone: phone
};

// Store object in array
users.push(user);

// Save array to localStorage
localStorage.setItem("users", JSON.stringify(users));

// Access the div
let userContainer = document.getElementById("userContainer");

// Clear previous content
userContainer.innerHTML = "";

// Retrieve data from localStorage
let storedUsers = JSON.parse(localStorage.getItem("users")) || [];

// Display users using forEach()
storedUsers.forEach(function(user, index) {

    userContainer.innerHTML += `
        <div class="user-card">
            <h2>User ${index + 1}</h2>
            <p><strong>Full Name:</strong> ${user.fullName}</p>
            <p><strong>Age:</strong> ${user.age}</p>
            <p><strong>City:</strong> ${user.city}</p>
            <p><strong>Profession:</strong> ${user.profession}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
        </div>
    `;
});