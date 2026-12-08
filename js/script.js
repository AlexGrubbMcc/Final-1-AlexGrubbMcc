$(function () {

    $("#signup-form").on("submit", function (event) {
        event.preventDefault();
        this.reset();
        $("#signup-status").text("Thanks! You completed the demo signup.");
    });

    $(".tab-panel").hide();
    $(".tab-panel").first().show();

    $(".tab-button").click(function () {
        const button = $(this);
        const panel = "#" + button.data("tab");

        $(".tab-button").removeClass("tab-active").attr("aria-pressed", "false");
        button.addClass("tab-active").attr("aria-pressed", "true");
        $(".tab-panel").hide();
        $(panel).show();
    });

    $(".faq-answer").hide();

    $(".faq-question").click(function () {
        const question = $(this);
        const previous = $(".faq-open").not(this);

        previous.removeClass("faq-open").attr("aria-expanded", "false");
        previous.next(".faq-answer").stop(true, true).hide();

        question.toggleClass("faq-open");
        question.attr("aria-expanded", question.hasClass("faq-open"));
        question.next(".faq-answer").stop(true, true).slideToggle();
    });

    let burgerCount = 0;

    $("#cart-form").on("submit", function (event) {
        event.preventDefault();

        const quantity = Number($("#quantity").val());
        burgerCount = burgerCount + quantity;

        let burgerWord = "burgers";
        if (burgerCount === 1) {
            burgerWord = "burger";
        }

        $("#cart-status").text("Demo cart: " + burgerCount + " " + burgerWord);
    });
});
