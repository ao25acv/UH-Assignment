async function loadSidecurrent_underline() {

    const slot = document.getElementById("sidecurrent_underline-slot");
    const res = await fetch("../Universal/universal.html");
    slot.innerHTML = await res.text();

    document.querySelectorAll(".sidecurrent_underline nav a").forEach(a => {
        a.classList.toggle("active", a.pathname === location.pathname);
    });
    startClock();
}

loadSidecurrent_underline();

var current_underlines = document.querySelectorAll(".selector");

for (var i = 0; i < current_underlines.length; i++) {
    Set_up_current_underline(current_underlines[i]);
}

function Set_up_current_underline(current_underline) {
    var buttons = current_underline.querySelectorAll(".btn");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].onclick = function () {
            select(this, current_underline);
        };
    }
    select(buttons[0], current_underline);
}

function select(clicked, current_underline) {
    var box = current_underline.parentElement;
    var buttons = current_underline.querySelectorAll(".btn");
    for (var i = 0; i < buttons.length; i++) {
        var section = box.querySelector("." + buttons[i].dataset.section);

        if (buttons[i] === clicked) {
            buttons[i].classList.add("active");
            if (section) section.hidden = false;
        } else {
            buttons[i].classList.remove("active");
            if (section) section.hidden = true;
        }
    }
}