
$(document).ready(function () {

    // Display current year
    $("#year").text(new Date().getFullYear());

    // Welcome message
    $(".hero h1").hide().fadeIn(1200);

    // Highlight navigation links
    $("nav a").hover(
        function () {
            $(this).css("color", "#60a5fa");
        },
        function () {
            $(this).css("color", "white");
        }
    );

});
