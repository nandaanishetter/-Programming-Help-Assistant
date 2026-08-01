// Check whether the user is logged in
const username = localStorage.getItem("username");

if (!username) {
    window.location.href = "login.html";
}

// Search programming question
async function searchQuestion() {

    const question = document.getElementById("question").value.trim();

    if (question === "") {
        alert("Please enter a question.");
        return;
    }

    try {

        const response = await fetch("/search", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ question })
        });

        const result = await response.json();

        document.getElementById("answer").innerText = result.answer;

        let history = JSON.parse(localStorage.getItem("history")) || [];

history.push({

question:question,

answer:result.answer,

date:new Date().toLocaleString()

});

localStorage.setItem("history",JSON.stringify(history));

    } catch (error) {

        console.error(error);

        document.getElementById("answer").innerText =
            "Something went wrong.";

    }

}

// Logout
function logout() {

    localStorage.removeItem("username");

    alert("Logged out successfully!");

    window.location.href = "login.html";

}