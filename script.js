fetch("/api/projects")
.then(res => res.json())
.then(data => {
    const container = document.getElementById("projects");

    data.forEach(project => {
        const div = document.createElement("div");
        div.classList.add("project");

        div.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
        `;

        container.appendChild(div);
    });
})
.catch(err => console.log(err));