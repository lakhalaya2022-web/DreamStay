
// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("active");
});

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
    });
});


// BOOKING FORM

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");


// Prevent past dates

const now = new Date();
const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
].join("-");

checkin.min = today;
checkout.min = today;

checkin.addEventListener("change", function () {

    checkout.min = checkin.value;

    if (checkout.value && checkout.value <= checkin.value) {
        checkout.value = "";
    }
});


// SUBMIT BOOKING

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;

    const arrival = checkin.value;
    const departure = checkout.value;

    const roomSelect = document.getElementById("roomType");

    const selectedRoom =
        roomSelect.options[roomSelect.selectedIndex];

    const room = selectedRoom.text;
    const roomPrice = Number(selectedRoom.dataset.price);

    const guests = document.getElementById("guests").value;


    // Check dates

    if (!arrival || !departure || departure <= arrival) {

        bookingMessage.textContent =
            "Please select a valid check-out date.";

        bookingMessage.style.color = "red";
        return;
    }


    // Check room price

    if (!roomPrice || roomSelect.value === "") {

        bookingMessage.textContent =
            "Please select a valid room.";

        bookingMessage.style.color = "red";
        return;
    }


    // Calculate number of nights

    const nights = (
        Date.parse(departure) -
        Date.parse(arrival)
    ) / 86400000;


    // Calculate room total

    const roomTotal = roomPrice * nights;


    // Calculate additional services

    const selectedServices =
        document.querySelectorAll(".extra-service:checked");

    let servicesTotal = 0;
    let servicesHTML = "";

    selectedServices.forEach(function (service) {

        const price = Number(service.dataset.price);

        servicesTotal += price;

        servicesHTML += `
            <tr>
                <td>${escapeHTML(service.value)}</td>
                <td>${price.toFixed(2)} €</td>
            </tr>
        `;
    });


    // Calculate final total

    const total = roomTotal + servicesTotal;


    // CREATE INVOICE PAGE

    const invoiceWindow = window.open(
        "",
        "BookingInvoice",
        "width=750,height=850"
    );

    if (!invoiceWindow) {

        alert("Please allow pop-ups to view your invoice.");
        return;
    }


    // Escape customer information

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }


    // Display invoice

    invoiceWindow.document.write(`

    <!DOCTYPE html>
    <html lang="en">

    <head>

        <meta charset="UTF-8">

        <meta name="viewport"
        content="width=device-width, initial-scale=1.0">

        <title>DreamStay - Booking Invoice</title>

        <style>

            body {
                font-family: Arial, sans-serif;
                background: #f5f2ed;
                padding: 30px;
                color: #333;
            }

            .invoice {
                background: white;
                max-width: 600px;
                margin: auto;
                padding: 40px;
                border-radius: 10px;
            }

            h1 {
                text-align: center;
                color: #92764b;
                letter-spacing: 3px;
            }

            h2 {
                text-align: center;
                margin-bottom: 30px;
            }

            h3 {
                color: #92764b;
                margin-top: 25px;
            }

            .line {
                border-bottom: 1px solid #ddd;
                padding: 10px 0;
                display: flex;
                justify-content: space-between;
                gap: 15px;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 10px;
            }

            td {
                padding: 10px;
                border-bottom: 1px solid #ddd;
            }

            td:last-child {
                text-align: right;
            }

            .total {
                font-size: 23px;
                font-weight: bold;
                color: #92764b;
                text-align: right;
                margin-top: 25px;
            }

            button {
                display: block;
                margin: 25px auto 0;
                padding: 13px 30px;
                background: #92764b;
                color: white;
                border: none;
                cursor: pointer;
                border-radius: 5px;
            }

            @media print {

                body {
                    background: white;
                    padding: 0;
                }

                .invoice {
                    box-shadow: none;
                }

                button {
                    display: none;
                }
            }

        </style>

    </head>

    <body>

        <div class="invoice">

            <h1>DREAMSTAY</h1>

            <h2>BOOKING INVOICE</h2>

            <hr>

            <h3>Customer Information</h3>

            <div class="line">
                <span>Full Name</span>
                <strong>${escapeHTML(name)}</strong>
            </div>

            <div class="line">
                <span>Email</span>
                <strong>${escapeHTML(email)}</strong>
            </div>

            <div class="line">
                <span>Guests</span>
                <strong>${escapeHTML(guests)}</strong>
            </div>


            <h3>Booking Details</h3>

            <div class="line">
                <span>Room</span>
                <strong>${escapeHTML(room)}</strong>
            </div>

            <div class="line">
                <span>Check-in</span>
                <strong>${arrival}</strong>
            </div>

            <div class="line">
                <span>Check-out</span>
                <strong>${departure}</strong>
            </div>

            <div class="line">
                <span>Number of Nights</span>
                <strong>${nights}</strong>
            </div>


            <h3>Price Details</h3>

            <div class="line">
                <span>Room Price</span>
                <strong>${roomTotal.toFixed(2)} €</strong>
            </div>

            <table>

                ${servicesHTML}

            </table>

            <div class="total">
                TOTAL: ${total.toFixed(2)} €
            </div>

            <hr>

            <p style="text-align:center">
                Thank you for choosing DreamStay!
            </p>

            <button onclick="window.print()">
                SAVE AS PDF / PRINT
            </button>

        </div>

    </body>

    </html>

    `);


    // Finish invoice page

    invoiceWindow.document.close();


    // Success message

    bookingMessage.textContent =
        "Your booking has been confirmed successfully!";

    bookingMessage.style.color = "#92764b";

});
