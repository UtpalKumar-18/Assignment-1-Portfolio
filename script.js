$(document).ready(function () {
    // Mobile navigation
    $("#menuToggle").on("click", function () {
        $("#navLinks").slideToggle(200);

        const isExpanded = $(this).attr("aria-expanded") === "true";
        $(this).attr("aria-expanded", String(!isExpanded));
    });

    // Contact form validation (front-end demo only)
    $("#contactForm").on("submit", function (event) {
        event.preventDefault();

        $(".error").text("");
        $("#successMessage").text("");

        let isValid = true;

        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const subject = $("#subject").val().trim();
        const message = $("#message").val().trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 2) {
            $("#nameError").text("Please enter your name (at least 2 characters).");
            isValid = false;
        }

        if (!emailPattern.test(email)) {
            $("#emailError").text("Please enter a valid email address.");
            isValid = false;
        }

        if (subject.length < 3) {
            $("#subjectError").text("Please enter a subject.");
            isValid = false;
        }

        if (message.length < 10) {
            $("#messageError").text("Message should contain at least 10 characters.");
            isValid = false;
        }

        if (isValid) {
            $("#successMessage")
                .hide()
                .text("Thank you! Your details passed validation. This demo does not send messages.")
                .fadeIn(300);

            $("#contactForm")[0].reset();
        }
    });
});
