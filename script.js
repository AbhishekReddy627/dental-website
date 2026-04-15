// Appointment Form
document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let date = document.getElementById("date").value;

    let message = `Appointment Request:
Name: ${name}
Phone: ${phone}
Date: ${date}`;

    let whatsappNumber = "919945593264"; // replace

    // ✅ Open WhatsApp
    let url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");

    // ✅ Send Email
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        name: name,
        phone: phone,
        date: date,
        message: "Appointment Request"
    });
});


// Enquiry Form
document.getElementById("enquiryForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("enqName").value;
    let email = document.getElementById("enqEmail").value;
    let msg = document.getElementById("enqMessage").value;

    let finalMessage = `Enquiry:
Name: ${name}
Email: ${email}
Message: ${msg}`;

    let whatsappNumber = "919876543210"; // replace

    // ✅ Open WhatsApp
    let url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(finalMessage)}`;
    window.open(url, "_blank");

    // ✅ Send Email
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        name: name,
        email: email,
        message: msg
    });
});