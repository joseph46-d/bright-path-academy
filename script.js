document.addEventListener("DOMContentLoaded", function() {

    const bookingForm= document.getElementById("bookingForm");
    const contactForm= document.getElementById("contactForm");

    // Reading progress bar
    const progressBar= document.createElement("div");
    progressBar.id= "readingProgress";
    progressBar.style.cssText= "position:fixed;top:0;left:0;height:4px;width:0;background:#F07858;z-index:9999;transition:width 0.1s;";
    document.body.appendChild(progressBar);

    window.addEventListener("scroll", function() {
        const pageHeight= document.documentElement.scrollHeight - window.innerHeight;
        const progress= pageHeight > 0 ? (window.scrollY / pageHeight) * 100 : 0;
        progressBar.style.width= progress + "%";
    });

    // Back to top button
    const topButton= document.createElement("button");
    topButton.innerHTML= "↑";
    topButton.setAttribute("aria-label", "Back to top");
    topButton.style.cssText= "position:fixed;bottom:25px;right:25px;width:45px;height:45px;border:none;border-radius:50%;background:#193B63;color:white;font-size:24px;cursor:pointer;display:none;z-index:1000;box-shadow:0 3px 10px rgba(0,0,0,0.2);";
    document.body.appendChild(topButton);

    window.addEventListener("scroll", function() {
        topButton.style.display= window.scrollY > 350 ? "block" : "none";
    });

    topButton.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // Reveal sections as visitors scroll
    const revealItems= document.querySelectorAll("main section");

    if ("IntersectionObserver" in window) {
        revealItems.forEach(function(section) {
            section.style.opacity= "0";
            section.style.transform= "translateY(25px)";
            section.style.transition= "opacity 0.7s ease, transform 0.7s ease";
        });

        const revealObserver= new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity= "1";
                    entry.target.style.transform= "translateY(0)";
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealItems.forEach(function(section) {
            revealObserver.observe(section);
        });
    }

    // Form validation helpers
    function checkName(field) {
        field.setCustomValidity("");

        if (field.value.trim().length < 2) {
            field.setCustomValidity("Please enter your full name.");
            return false;
        }

        return true;
    }

    function checkEmail(field) {
        field.setCustomValidity("");

        const emailPattern= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(field.value.trim())) {
            field.setCustomValidity("Please enter a valid email address.");
            return false;
        }

        return true;
    }

    function checkTelephone(field) {
        field.setCustomValidity("");

        const phonePattern= /^[+]?[\d\s()-]{7,20}$/;

        if (!phonePattern.test(field.value.trim())) {
            field.setCustomValidity("Please enter a valid telephone number.");
            return false;
        }

        return true;
    }

    function checkAddress(field) {
        field.setCustomValidity("");

        if (field.value.trim().length < 5) {
            field.setCustomValidity("Please enter a complete address.");
            return false;
        }

        return true;
    }

    function checkRequired(field, message) {
        field.setCustomValidity("");

        if (!field.value.trim()) {
            field.setCustomValidity(message);
            return false;
        }

        return true;
    }

    function clearFieldError(field) {
        field.addEventListener("input", function() {
            field.setCustomValidity("");
        });
    }

    // Contact form
    if (contactForm) {
        const name= document.getElementById("contactFullName");
        const email= document.getElementById("contactEmail");
        const telephone= document.getElementById("contactTelephone");
        const address= document.getElementById("contactAddress");
        const subject= document.getElementById("contactSubject");
        const message= document.getElementById("contactMessage");
        const status= document.getElementById("contactMessageStatus");

        [name, email, telephone, address, subject, message].forEach(clearFieldError);

        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const checks= [
                checkName(name),
                checkEmail(email),
                checkTelephone(telephone),
                checkAddress(address),
                checkRequired(subject, "Please choose a message topic."),
                checkRequired(message, "Please enter your message.")
            ];

            if (checks.includes(false)) {
                contactForm.reportValidity();
                status.textContent= "Please check the highlighted fields.";
                status.className= "text-danger mt-2";
                return;
            }

            status.textContent= "Your information passed the form checks. This demonstration form does not send messages yet.";
            status.className= "text-success mt-2";
            contactForm.reset();
        });
    }

    // Booking form
    if (bookingForm) {
        const name= document.getElementById("studentName");
        const age= document.getElementById("studentAge");
        const email= document.getElementById("email");
        const telephone= document.getElementById("telephone");
        const address= document.getElementById("address");
        const subject= document.getElementById("subject");
        const tutor= document.getElementById("tutor");
        const format= document.getElementById("lessonFormat");
        const level= document.getElementById("lessonLevel");
        const date= document.getElementById("lessonDate");
        const time= document.getElementById("lessonTime");
        const status= document.getElementById("bookingMessage");

        const tutors= {
            "Mathematics": ["Maya Joseph"],
            "English Language": ["Arjun Singh"],
            "Science": ["Daniel Charles"],
            "Information Technology": ["Elena James"],
            "Social Studies": [],
            "Study Skills": []
        };

        // Set today's date as the earliest booking date
        const today= new Date();
        const year= today.getFullYear();
        const month= String(today.getMonth() + 1).padStart(2, "0");
        const day= String(today.getDate()).padStart(2, "0");

        date.min= `${year}-${month}-${day}`;

        // Update tutors when a subject is selected
        subject.addEventListener("change", function() {
            const selectedTutors= tutors[subject.value] || [];

            tutor.innerHTML= '<option value="">No preference</option>';

            selectedTutors.forEach(function(tutorName) {
                const option= document.createElement("option");
                option.value= tutorName;
                option.textContent= tutorName;
                tutor.appendChild(option);
            });
        });

        [name, age, email, telephone, address, subject, tutor, format, level, date, time].forEach(clearFieldError);

        bookingForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const checks= [
                checkName(name),
                checkEmail(email),
                checkTelephone(telephone),
                checkAddress(address),
                checkRequired(subject, "Please choose a subject."),
                checkRequired(format, "Please choose a lesson format."),
                checkRequired(level, "Please choose the student's level."),
                checkRequired(date, "Please select a preferred date."),
                checkRequired(time, "Please select a preferred time.")
            ];

            age.setCustomValidity("");

            if (!age.value || Number(age.value) < 4 || Number(age.value) > 100) {
                age.setCustomValidity("Please enter a valid age.");
                checks.push(false);
            }

            date.setCustomValidity("");

            if (date.value && date.value < date.min) {
                date.setCustomValidity("Please choose today or a future date.");
                checks.push(false);
            }

            if (checks.includes(false)) {
                bookingForm.reportValidity();
                status.textContent= "Please check the information entered and try again.";
                status.className= "text-danger mt-3";
                return;
            }

            status.textContent= "Your information passed the form checks. This demonstration form does not submit or save bookings yet.";
            status.className= "text-success mt-3";
            bookingForm.reset();
        });
    }

    // Automatically update copyright year
    const footerYear= document.querySelector(".footer-bottom p");

    if (footerYear) {
        footerYear.innerHTML= "&copy; " + new Date().getFullYear() + " Bright Path Academy. All rights reserved.";
    }

});
