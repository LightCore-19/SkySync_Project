 // SEARCH FLIGHT

    const searchBtn = document.querySelector(".search-btn");

    searchBtn.addEventListener("click", function(event){

      event.preventDefault();

      const from = document.querySelector('input[placeholder="Enter departure city"]').value;

      const to = document.querySelector('input[placeholder="Enter destination"]').value;

      if(from === "" || to === ""){

        alert("Please fill in departure and destination.");

      }else{

        alert(`Searching flights from ${from} to ${to}`);

      }

    });


    // BOOK NOW BUTTONS

    const bookButtons = document.querySelectorAll(".flight-card button");

    const bookingList = document.querySelector(".booking-list");

    bookButtons.forEach(button => {

      button.addEventListener("click", function(){

        const card = this.parentElement;

        const flightName = card.querySelector("h3").innerText;

        const flightInfo = card.querySelector("p").innerText;

        const flightPrice = card.querySelector("span").innerText;

        // CREATE NEW BOOKING
        const bookingItem = document.createElement("div");

        bookingItem.classList.add("booking-item");

        bookingItem.innerHTML = `
          <h3>${flightName}</h3>
          <p>${flightInfo}</p>
          <p>Price: ${flightPrice}</p>
          <p>Status: Confirmed</p>
        `;

        // ADD TO BOOKINGS
        bookingList.appendChild(bookingItem);

        // ALERT
        alert(`${flightName} added to your bookings!`);

      });

    });


    // CONTACT FORM

    const contactForm = document.querySelector(".contact-form");

    contactForm.addEventListener("submit", function(event){

      event.preventDefault();

      const name = contactForm.querySelector('input[type="text"]').value;

      const email = contactForm.querySelector('input[type="email"]').value;

      const message = contactForm.querySelector("textarea").value;

      if(name === "" || email === "" || message === ""){

        alert("Please complete the contact form.");

      }else{

        alert("Message sent successfully!");

        contactForm.reset();

      }

    });


    // ACTIVE NAVIGATION

    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {

      link.addEventListener("click", function(){

        navLinks.forEach(nav => nav.classList.remove("active"));

        this.classList.add("active");

      });

    });