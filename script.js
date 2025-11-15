function checkPassword() {
    const password = document.getElementById("passwordInput").value;
    
    // Set your team password here
    const correctPassword = "team123"; // change to your preferred password

    if (password === correctPassword) {

        // EDITABLE GOOGLE SLIDES LINK (your teammate can edit)
        window.location.href = "https://docs.google.com/presentation/d/1aluY12-T-IHh83E-UI_1p-rl2hFN8U1P/edit?usp=sharing";

    } else {
        document.getElementById("message").innerText = "Wrong password! Access denied.";
        alert("Unauthorized access attempt detected!");
    }
}
