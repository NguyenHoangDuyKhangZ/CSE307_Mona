function goTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
}
document.getElementById("top").addEventListener("click", goTop);

function toggleSidebar() {
    document.querySelector('.main-menu').classList.toggle('active');
}

window.addEventListener("scroll", function () {
    const topButton = document.getElementById("top");
    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

function scrollToRoomSection() {
    const roomSection = document.getElementById("room-section");
    if (roomSection) {
        roomSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}
document.getElementById("room-menu-link").addEventListener("click", scrollToRoomSection);

document.getElementById("booking-form").addEventListener("submit", function (event) {
    event.preventDefault();
    document.querySelectorAll(".error-message").forEach(error => error.style.display = "none");
    let isValid = true;

    const fullName = document.getElementById("full-name").value.trim();
    if (!fullName) {
        document.querySelector("#full-name + .error-message").style.display = "block";
        isValid = false;
    }

    const checkIn = document.getElementById("check-in").value;
    if (!checkIn) {
        document.querySelector("#check-in + .error-message").style.display = "block";
        isValid = false;
    }

    const guests = document.getElementById("guests").value;
    if (!guests || guests <= 0) {
        document.querySelector("#guests + .error-message").style.display = "block";
        isValid = false;
    }

    const phone = document.getElementById("phone").value;
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
        document.querySelector("#phone + .error-message").style.display = "block";
        isValid = false;
    }

    const checkOut = document.getElementById("check-out").value;
    if (!checkOut) {
        document.querySelector("#check-out + .error-message").style.display = "block";
        isValid = false;
    }

    const roomType = document.getElementById("room-type").value;
    if (!roomType) {
        document.querySelector("#room-type + .error-message").style.display = "block";
        isValid = false;
    }

    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
        document.querySelector("#check-out + .error-message").textContent = "Ngày đi phải sau ngày đến";
        document.querySelector("#check-out + .error-message").style.display = "block";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
        this.submit();
    }
});