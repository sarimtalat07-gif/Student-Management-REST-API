
const studentContainer =
    document.querySelector("#students");

const message =
    document.querySelector("#message");

const studentForm =
    document.querySelector("#studentForm");

const searchInput =
    document.querySelector("#search");

const API =
    "https://jsonplaceholder.typicode.com/users";

// GET: Fetch all students

async function getStudents() {

    try {

        message.textContent = "Loading...";

        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Error: " + response.status);
        }

        const students = await response.json();

        message.textContent = "";

        displayStudents(students);

    }

    catch (error) {

        message.textContent = error.message;

    }

}


// Display students on webpage

function displayStudents(students) {

    studentContainer.innerHTML = "";

    students.forEach(student => {

        studentContainer.innerHTML += `

            <div class="student">

                <h3>${student.name}</h3>

                <p>Email: ${student.email}</p>

                <p>City: ${student.address.city}</p>

                <button onclick="updateStudent(${student.id})">
                    Update
                </button>

                <button class="delete-btn"
                    onclick="deleteStudent(${student.id})">
                    Delete
                </button>

            </div>

        `;

    });

}


// POST: Add a new student

studentForm.addEventListener("submit", async function(e) {

    e.preventDefault();

    const newStudent = {

        name: document.querySelector("#name").value,

        email: document.querySelector("#email").value,

        address: {
            city: document.querySelector("#city").value
        }

    };

    try {

        const response = await fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newStudent)

        });

        if (!response.ok) {
            throw new Error("Error: " + response.status);
        }

        const data = await response.json();

        alert("Student added! ID: " + data.id);

        studentForm.reset();

    }

    catch(error) {

        alert(error.message);

    }

});


// PATCH: Update student information

async function updateStudent(id) {

    const newName = prompt("Enter new student name:");

    if (!newName) return;

    try {

        const response = await fetch(`${API}/${id}`, {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: newName
            })

        });

        if (!response.ok) {
            throw new Error("Error: " + response.status);
        }

        const data = await response.json();

        alert("Updated student: " + data.name);

    }

    catch(error) {

        alert(error.message);

    }

}


// DELETE: Remove student

async function deleteStudent(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) return;

    try {

        const response = await fetch(`${API}/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Error: " + response.status);
        }

        alert("Student deleted successfully!");

    }

    catch(error) {

        alert(error.message);

    }

}


// Search students

searchInput.addEventListener("input", async function() {

    const searchValue = searchInput.value.toLowerCase();

    try {

        const response = await fetch(API);
 
        if (!response.ok) {  
            throw new Error("Error: " + response.status);
        }

        const students = await response.json();

        const filteredStudents = students.filter(student =>

            student.name.toLowerCase().includes(searchValue)

        );

        displayStudents(filteredStudents);

    }

    catch(error) {

        message.textContent = error.message;

    }

});


// Run application

getStudents();
