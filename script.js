function redirectWithAnimation() {
    const btnStart = document.getElementById("initiate");
    let coverLayer = document.getElementById("title-cover");
    let loadingLayer = document.getElementById("title-options");
    const loading = document.querySelector(".loading");
    let loadingText = document.getElementById("loading-text");

    let loginBox = document.querySelector(".login-buttons");
    let loginBtn = document.getElementById("btn-login");
    let registerBtn = document.getElementById("btn-register");

    btnStart.style.opacity = "0";
    coverLayer.style.left = "0";

    setTimeout(() => {
        loadingLayer.style.opacity = "1";
        loadingLayer.style.zIndex = "1";
        loading.classList.add("animate");
    }, 2300);

    setTimeout(() => {
        loadingText.style.opacity = "1";
        loadingText.style.top = "-70%";
    }, 5500);

    setTimeout(() => {
        loginBox.style.opacity = "1";
        loginBox.style.top = "150%";
    }, 5700);

    setTimeout(() => {
        loginBtn.style.left = "20%";
        registerBtn.style.left = "80%";
    }, 6900);

    setTimeout(() => {
        loginBtn.style.color = "var(--silver)";
        registerBtn.style.color = "var(--silver)";
    }, 7200);
}

document.getElementById("initiate")?.addEventListener("click", redirectWithAnimation);







document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById("form");
    const button = document.getElementById("entBtn");
    

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent page reload

        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value;
        let title = document.getElementById("title");

        let loginCamps = document.querySelectorAll(".form-group");
        
        // Reset form style first
        form.style.border = "";
        form.style.boxShadow = "";
        form.style.animation = "";

        // Validate empty inputs
        if (email === "" || password === "") {
            form.style.border = "3px solid rgb(184, 50, 50)";
            form.style.boxShadow = "0px 10px 30px rgb(184, 50, 50)";
            form.offsetHeight;
            form.style.animation = "shake 0.3s";
            return; // Stop here, no refresh
        }

        // Validate credentials
        if (email !== "a@a.com" || password !== "123") {
            form.offsetHeight;
            form.style.animation = "shake 0.3s"
            form.style.border = "3px solid rgb(184, 50, 50)";
            form.style.boxShadow = "0px 10px 30px rgb(184, 50, 50)";
        } else {
            form.style.border = "3px solid rgb(50, 184, 57)";
            form.style.boxShadow = "0px 10px 40px rgb(50, 184, 57)";
            form.style.animation = "success 0.7s";
            button.style.background = "rgb(50, 184, 57)";
            button.style.borderRadius = "50%";
            button.style.border = "3px solid rgb(50, 184, 57)";
            button.style.width = "12%";
            button.textContent = "✔";
            button.style.boxShadow = "0px 0px 30px rgb(50, 184, 57)";
            button.style.color = "rgb(157, 245, 157)";
            

            setTimeout(() => {
                // title
                title.style.opacity = "0";
                loginCamps.forEach(group => {
                 group.style.opacity = "0"; 
                });
                button.style.transition = "1s ease";
                button.style.width = "50%";
                button.style.height = "50%";
                button.style.bottom = "25%";
                button.style.left = "50%";
                button.style.fontSize = "106px";
                button.style.cursor = "default";
                button.style.userSelect = "none";
                button.style.boxShadow = "0px 0px 40px rgba(0, 0, 0, 0.18)";

                form.style.background = "rgb(41, 167, 34)";
            }, 1000);

            setTimeout(() => {
                form.style.top = "-200%";
                form.style.transition = "1.5s ease";
            }, 2000);


            setTimeout(() => {
                window.location.href = "main.html";
            }, 2500);
        }
    });
});


let isStopped = false;

function toggleAnimation() {
  const animatedTexts = document.querySelectorAll(".list-name");

  animatedTexts.forEach(text => {
    text.style.animationPlayState = isStopped ? "running" : "paused";
  });

  isStopped = !isStopped;
}

document.getElementById("list-name-animate")?.addEventListener("click", toggleAnimation);


function getTime() {
    
}
















function listCreate() {
  const createSection = document.getElementById("create-section");
  createSection.style.bottom = "0";

  // Delay adding the outside click listener to avoid catching the opening click
  setTimeout(() => {
    document.addEventListener("click", function handleOutsideClick(e) {
      if (!createSection.contains(e.target)) {
        createSection.style.bottom = "-100%";
        document.removeEventListener("click", handleOutsideClick);
      }
    });
  }, 0); // 0ms is enough to let the initial click finish
}

















function fillData() {

    // ------------------ FORM OUTPUT

    // Needs to be Max 22 --> 20 Recommended
    let boxTaskTitle = document.getElementById("create-task-title");

    // Opacity --> 0 Since no DATA
    let boxTaskTextPrio = document.getElementById("create-task-prio-text");

    // Opacity --> 0 Since no DATA change to 1 after insertion
    let boxTaskStarsBox = document.getElementById("create-task-prio-stars");
    let boxTaskStars = document.getElementById("create-task-star");


    // ----------------- FORM INPUT

    let formTitle = document.getElementById("task-title").value;
    let formPriority = document.getElementById("task-color").value;
    // Only 2 Elements that will be displayed on the boxes



    // ----------------- FUNCTIONALITY
    

}
