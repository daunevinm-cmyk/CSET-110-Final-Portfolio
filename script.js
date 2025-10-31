function showProjects() {
    const projects = document.getElementById("projects")
    const button = document.querySelector("button")
    if(projects.style.display === "none") {
        projects.style.display = "block"
        button.textContent = "Hide Projects"
    }

    else {
        projects.style.display = "none"
        button.textContent = "Show Projects"
    }
}