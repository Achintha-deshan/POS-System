const USERNAME = "admin";
const PASSWORD = "1234";

$(document).ready(() => {
    // Initially hide main section & pages
    $("#mainsection").hide();
    $(".page").hide();
    $("#loginSection").show();

    // Login button
    $("#btnLogin").click(() => {
        const username = $("#username").val().trim();
        const password = $("#password").val().trim();

        if (username === USERNAME && password === PASSWORD) {
            // Hide login section
            $("#loginSection").hide();

            // Show main section + home page
            $("#mainsection").show();
            $(".page").hide();
            $("#home-page").show();

            // Clear login fields
            $("#username").val("");
            $("#password").val("");
            $("#loginError").hide();
        } else {
            $("#loginError").show();
        }
    });

    // Navbar navigation
    $(".nav-link").click(function (e) {
        e.preventDefault();
        const target = $(this).data("target");

        // Show selected page
        $(".page").hide();
        $("#" + target).show();
    });
});
