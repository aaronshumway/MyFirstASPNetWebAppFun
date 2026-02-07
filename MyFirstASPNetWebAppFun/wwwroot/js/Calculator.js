// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

$(function () {

    $("#btnCalculate").on("click", function () {
        // Hide any previous error
        $("#hoursError").hide();

        // Get hours as a number
        var hours = parseFloat($("#hours").val());

        // Validate: must be a real number > 0
        if (isNaN(hours) || hours <= 0) {
            $("#total").val("");
            $("#hoursError").show();
            return;
        }

        // Get rate (from global set in Razor)
        var rate = parseFloat(window.hourlyRate);

        var total = hours * rate;

        // Show in output (2 decimals)
        $("#total").val("$" + total.toFixed(2));
    });

});
