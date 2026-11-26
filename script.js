
// Generate Prompt Function

function generatePrompt() {

    // Get input values

    let role = document.getElementById("role").value.trim();

    let task = document.getElementById("task").value.trim();

    let context = document.getElementById("context").value.trim();

    let constraints = document.getElementById("constraints").value.trim();

    let format = document.getElementById("format").value;

    // Check required fields

    if (role === "" || task === "") {

        alert("Please enter Role and Task!");

        return;
    }

    // Create prompt

    let prompt = `Act as ${role}.

Task:
${task}

Context:
${context || "No additional context provided."}

Constraints:
${constraints || "No specific constraints provided."}

Output Format:
${format || "Use a clear and organized format."}

Please provide an accurate, clear and helpful response.`;

    // Display prompt

    document.getElementById("output").innerText = prompt;

}


// Copy Prompt Function

function copyPrompt() {

    let prompt = document.getElementById("output").innerText;

    if (prompt === "Your prompt will appear here...") {

        alert("Please generate a prompt first!");

        return;
    }

    navigator.clipboard.writeText(prompt)

        .then(function() {

            alert("Prompt copied successfully!");

        })

        .catch(function() {

            alert("Unable to copy. Please copy manually.");

        });

}


// Clear Function

function clearFields() {

    document.getElementById("role").value = "";

    document.getElementById("task").value = "";

    document.getElementById("context").value = "";

    document.getElementById("constraints").value = "";

    document.getElementById("format").value = "";

    document.getElementById("output").innerText =
        "Your prompt will appear here...";

}


// Sample Prompt Function

function loadSample() {

    document.getElementById("role").value =
        "a computer science teacher";

    document.getElementById("task").value =
        "Explain Artificial Intelligence.";

    document.getElementById("context").value =
        "I am a first-year college computer science student.";

    document.getElementById("constraints").value =
        "Use simple English, include five important points and real-world examples.";

    document.getElementById("format").value =
        "Bullet Points";

    // Generate sample prompt

    generatePrompt();

}
