const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.textContent = "☀️";
    }
    else{
        themeBtn.textContent = "🌙";
    }
});

async function loadProjects(){

    try{

        const response =
        await fetch("http://localhost:5000/projects");

        const projects =
        await response.json();

        const container =
        document.getElementById("projectContainer");

        container.innerHTML = "";

        projects.forEach(project => {

            container.innerHTML += `
                <div class="project-card">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                </div>
            `;
        });

    }
    catch(error){

        console.log(error);
    }
}

loadProjects();

document
.getElementById("contactForm")
.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const data = {

        name:
        document.getElementById("name").value,

        email:
        document.getElementById("email").value,

        message:
        document.getElementById("message").value
    };

    const response =
    await fetch(
        "http://localhost:5000/contact",
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        }
    );

    const result =
    await response.json();

    alert(result.message);
});