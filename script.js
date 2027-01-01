const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const property = document.getElementById("property").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("New Property Enquiry");

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nPhone: " + phone +
        "\nProperty: " + property +
        "\nMessage: " + message
    );

    window.location.href =
        "mailto:hello@namouraventures.com?subject=" +
        subject + "&body=" + body;

});