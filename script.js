const bookingForm = document.querySelector(".booking-form");
const checkinInput = document.getElementById("checkin");
const checkoutInput = document.getElementById("checkout");
const bookingResult = document.getElementById("booking-result");
const dayInMilliseconds = 24 * 60 * 60 * 1000;

function formatCalendarDate(timestamp) {
    const date = new Date(timestamp);
    if (!Number.isFinite(date.getTime())) {
        return "";
    }

    const year = String(date.getUTCFullYear()).padStart(4, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    return [year, month, day].join("-");
}

function setBookingDateLimits() {
    const today = new Date();
    const localDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    checkinInput.min = formatCalendarDate(localDay);

    const earliestArrival = Math.max(checkinInput.valueAsNumber || localDay, localDay);
    checkoutInput.min = formatCalendarDate(earliestArrival + dayInMilliseconds);
}

setBookingDateLimits();
window.addEventListener("pageshow", setBookingDateLimits);
bookingForm.querySelector(".booking-button").disabled = false;

bookingForm.addEventListener("input", () => {
    setBookingDateLimits();
    bookingResult.replaceChildren();
});

bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    setBookingDateLimits();
    if (!bookingForm.reportValidity()) {
        return;
    }

    const nights = (checkoutInput.valueAsNumber - checkinInput.valueAsNumber) / dayInMilliseconds;
    if (!Number.isFinite(nights) || nights < 1) {
        bookingResult.textContent = "Check-out date must be later than check-in date.";
        return;
    }

    const roomPrice = Number(document.getElementById("room").value);
    const guests = document.getElementById("guests").value;

    bookingResult.innerHTML = '<div class="booking-summary"><h3>Demo Booking Summary</h3></div>';
    const summary = bookingResult.firstElementChild;
    const details = [
        ["Check-in", checkinInput.value],
        ["Check-out", checkoutInput.value],
        ["Guests", guests],
        ["Room price", '$' + roomPrice + " / night"],
        ["Nights", nights]
    ];

    for (const [label, value] of details) {
        const row = document.createElement("div");
        row.className = "summary-line";
        const title = document.createElement("span");
        title.textContent = label;
        const answer = document.createElement("strong");
        answer.textContent = value;
        row.append(title, answer);
        summary.append(row);
    }

    const total = document.createElement("div");
    total.className = "summary-total";
    total.textContent = "Total: $" + (nights * roomPrice);
    summary.append(total);

    const confirm = document.createElement("button");
    confirm.type = "button";
    confirm.className = "confirm-button";
    confirm.textContent = "Confirm Demo Booking";
    summary.append(confirm);

    confirm.addEventListener("click", () => {
        bookingResult.innerHTML = '<div class="booking-success"><h3 tabindex="-1">Demo Booking Complete</h3><p>No reservation was made.</p></div>';
        bookingResult.querySelector("h3").focus();
    });
});

const lightbox = document.getElementById("lightbox");
const lightboxError = lightbox.querySelector(".lightbox-error");

if (typeof lightbox.showModal === "function") {
    document.querySelectorAll(".gallery-grid a").forEach((link) => {
        link.addEventListener("click", (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
                return;
            }

            event.preventDefault();
            lightbox.querySelector("img")?.remove();
            lightboxError.hidden = true;
            const image = new Image();
            image.alt = link.querySelector("img").alt;
            image.hidden = true;
            image.addEventListener("load", () => {
                image.hidden = false;
            });
            image.addEventListener("error", () => {
                if (image.isConnected) {
                    lightboxError.hidden = false;
                }
            });
            lightbox.append(image);
            image.src = link.href;
            lightbox.showModal();
        });
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });
}

const backToTop = document.getElementById("backToTop");

function updateBackToTop() {
    const scrollTop = window.scrollY ?? document.scrollingElement?.scrollTop ?? 0;
    backToTop.classList.toggle("show", scrollTop >= 400);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
window.addEventListener("pageshow", updateBackToTop);
updateBackToTop();

backToTop.addEventListener("click", () => {
    document.getElementById("home").focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "auto" });
});

if ("IntersectionObserver" in window) {
    const revealElements = document.querySelectorAll(
        "main section"
    );

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}
