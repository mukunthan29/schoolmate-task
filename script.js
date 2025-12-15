function toggle() {
    let box = document.getElementById("nav-icon");
    box.hidden = !box.hidden;
}


document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".school-fee1").style.display = "none";
});

function myFun() {
    const box = document.querySelector(".school-fee1");
    const text = document.getElementById("toggle-text");
    console.log(box)

    if (box.style.display === "none") {
        // SHOW
        box.style.display = "block";
        text.textContent = "Hide Concession Fee Details";
    } else {
        // HIDE AGAIN
        box.style.display = "none";
        text.textContent = "View Concession Fee Details";
    }
}


document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".school-fee2").style.display = "none";
});

function myFun2() {
    const box = document.querySelector(".school-fee2");
    const text = document.getElementById("toggle-text2");
    console.log(box)

    if (box.style.display === "none") {
        // SHOW
        box.style.display = "block";
        text.textContent = "Hide Concession Fee Details";
    } else {
        // HIDE AGAIN
        box.style.display = "none";
        text.textContent = "View Concession Fee Details";
    }
}


document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".school-fee3").style.display = "none";
});

function myFun3() {
    const box = document.querySelector(".school-fee3");
    const text = document.getElementById("toggle-text3");
    console.log(box)

    if (box.style.display === "none") {
        // SHOW
        box.style.display = "block";
        text.textContent = "Hide Concession Fee Details";
    } else {
        // HIDE AGAIN
        box.style.display = "none";
        text.textContent = "View Concession Fee Details";
    }
}



document.addEventListener("DOMContentLoaded", () => {

  const tabs = document.querySelectorAll(".bg-color .tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      // 1. remove active from all tabs
      tabs.forEach(t => t.classList.remove("active"));

      // 2. hide all tables
      contents.forEach(c => c.classList.remove("active"));

      // 3. add active to clicked tab
      tab.classList.add("active");

      // 4. show related table
      const id = tab.dataset.tab;
      document.getElementById(id).classList.add("active");
    });
  });

});



document.addEventListener("DOMContentLoaded", () => {

  const tabs = document.querySelectorAll(".bg-color-1 .tab-btn1");
  const contents = document.querySelectorAll(".tab-content1");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      tabs.forEach(t => t.classList.remove("active1"));
      contents.forEach(c => c.classList.remove("active1"));

      tab.classList.add("active1");

      const id = tab.dataset.tab;
      document.getElementById(id).classList.add("active1");
    });
  });

});



document.addEventListener("DOMContentLoaded", () => {

  const tabs = document.querySelectorAll(".bg-color-2 .tab-btn2");
  const contents = document.querySelectorAll(".tab-content2");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      tabs.forEach(t => t.classList.remove("active2"));
      contents.forEach(c => c.classList.remove("active2"));

      tab.classList.add("active2");

      const id = tab.dataset.tab;
      document.getElementById(id).classList.add("active2");
    });
  });

});