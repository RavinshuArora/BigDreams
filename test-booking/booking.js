/* =====================================================
   BIG DREAM CONSULTATION BOOKING
   Slots   : /api/slots/
   Booking : /api/book/
===================================================== */

const booking = {
  consultationType: "online",
  date: null,        // Perth date, e.g. 2026-12-03
  time: null,        // Perth time, e.g. 11:00
  startIso: null,    // exact slot start (UTC)
  displayTime: null,
  timezone: "Australia/Perth",
  timezoneName: "Perth — AWST (UTC+8)",
  customer: {},
  price: 110,
  coupon: null,      // { code, amountCents, discountCents, baseCents }
  bookingId: null,   // /api/book/ se milta hai
  holdToken: null
};

/* =====================================================
   SLOT HOLD RELEASE
   Payment ke bina wapas jaane par apna hold turant free karo,
   taaki wahi slot phir se dikhe.
===================================================== */

const STORAGE_KEY = "bdvBooking";
let releasePromise = Promise.resolve();

function sendRelease(id, token) {
  if (!id || !token) return Promise.resolve();
  return fetch("/api/release/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ bookingId: id, holdToken: token }),
    keepalive: true
  }).catch(() => {});
}

function releaseHold() {
  const id = booking.bookingId;
  const token = booking.holdToken;
  booking.bookingId = null;
  booking.holdToken = null;
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  if (id && token) releasePromise = sendRelease(id, token);
  return releasePromise;
}

// Westpac page se browser Back ya refresh karke aaye: purana hold chhodo
(function releaseStaleHold() {
  if (new URLSearchParams(window.location.search).get("result")) return;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    localStorage.removeItem(STORAGE_KEY);
    if (saved && saved.bookingId) {
      console.log("Releasing previous slot hold", saved.bookingId);
      releasePromise = sendRelease(saved.bookingId, saved.holdToken);
    }
  } catch (e) {}
})();

/* ---------- ICONS ---------- */

const googleMeetIcon = `
<svg class="consultation-svg-icon google-meet-icon" viewBox="0 0 48 48" width="28" height="28" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 12h21c2.21 0 4 1.79 4 4v16c0 2.21-1.79 4-4 4H8c-2.21 0-4-1.79-4-4V16c0-2.21 1.79-4 4-4Z" fill="#4285F4"/>
  <path d="M15 12h14c2.21 0 4 1.79 4 4v16c0 2.21-1.79 4-4 4H15V12Z" fill="#34A853"/>
  <path d="M33 19.5 42 14v20l-9-5.5v-9Z" fill="#FBBC04"/>
  <path d="M33 19.5 42 14v8.2l-9 5.5v-8.2Z" fill="#EA4335"/>
</svg>`;

const personIcon = `
<svg class="consultation-svg-icon person-icon" viewBox="0 0 48 48" width="28" height="28" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="15" r="8" fill="currentColor"/>
  <path d="M10 40c1.7-8.3 6.4-13 14-13s12.3 4.7 14 13H10Z" fill="currentColor"/>
</svg>`;

const consultationConfig = {
  online: {
    title: "Online Consultation",
    appointmentTitle: "Online Google Meeting",
    icon: googleMeetIcon,
    locationType: "Online",
    locationText: "Google Meet link will be provided by email.",
    reviewLocation: "Google Meet",
    successLocation: "Google Meet"
  },
  inperson: {
    title: "In-Person Consultation",
    appointmentTitle: "In-Person Office Consultation",
    icon: personIcon,
    locationType: "In Person",
    locationText: "Big Dream office · 2/3 Lawrence Avenue, West Perth WA 6005",
    reviewLocation: "Big Dream Office",
    successLocation: "2/3 Lawrence Avenue, West Perth WA 6005"
  }
};

/* ---------- ELEMENTS ---------- */

const steps = document.querySelectorAll(".booking-step");
const progressSteps = document.querySelectorAll(".progress-step");
const consultationCards = document.querySelectorAll(".consultation-card");
const timezoneSelect = document.getElementById("timezoneSelect");
const calendarDays = document.getElementById("calendarDays");
const calendarMonth = document.getElementById("calendarMonth");
const calendarTimezone = document.getElementById("calendarTimezone");
const selectedDateText = document.getElementById("selectedDateText");
const slotTimezone = document.getElementById("slotTimezone");
const timeSlots = document.getElementById("timeSlots");

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function getToday() {
  return new Date();
}

let currentCalendarMonth = new Date(getToday().getFullYear(), getToday().getMonth(), 1);
let selectedCalendarDate = null;

/* =====================================================
   LIVE AVAILABILITY (from /api/slots/)
===================================================== */

let availability = {};        // { "2026-12-03": [ { time: "11:00", start: "...Z" } ] }
let availabilityError = false;

function perthHHMM(iso) {
  const d = new Date(new Date(iso).getTime() + 8 * 3600 * 1000);
  return String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0");
}

async function loadAvailability() {
  await releasePromise; // pehle apna hold free ho, phir slots lao
  try {
    const res = await fetch("/api/slots/", { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();

    const map = {};
    (data.days || []).forEach(day => {
      map[day.date] = day.slots.map(s => ({ time: perthHHMM(s.start), start: s.start }));
    });

    availability = map;
    availabilityError = false;

    const firstDate = Object.keys(map).sort()[0];
    if (firstDate) {
      const [y, m] = firstDate.split("-").map(Number);
      currentCalendarMonth = new Date(y, m - 1, 1);
    }
  } catch (err) {
    console.error("Could not load slots", err);
    availability = {};
    availabilityError = true;
  }
}

let availabilityPromise = loadAvailability();

/* =====================================================
   FORMAT HELPERS
===================================================== */

function formatDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(date) {
  return date.toLocaleDateString("en-AU", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}

function formatTimeInZone(iso, tz) {
  return new Date(iso).toLocaleTimeString("en-AU", {
    timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true
  });
}

function formatDateInZone(iso, tz) {
  return new Date(iso).toLocaleDateString("en-AU", {
    timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}

function getTimezoneShortName(timezone) {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: timezone, timeZoneName: "short"
  }).formatToParts(new Date());
  const zone = parts.find(p => p.type === "timeZoneName");
  return zone ? zone.value : timezone;
}

/* =====================================================
   STEP NAVIGATION
===================================================== */

function refreshCalendar() {
  availabilityPromise = loadAvailability();
  availabilityPromise.then(() => {
    renderCalendar();
    if (selectedCalendarDate) renderTimeSlots(selectedCalendarDate);
  });
}

function showStep(stepNumber) {
  // Review se pehle wale step par wapas: hold chhodo aur slots refresh karo
  if (stepNumber < 4 && booking.bookingId) {
    releaseHold();
    if (stepNumber === 2) refreshCalendar();
  }

  steps.forEach(step => step.classList.remove("active-step"));

  progressSteps.forEach((step, index) => {
    const n = index + 1;
    step.classList.remove("active", "completed");
    if (n === stepNumber) step.classList.add("active");
    else if (n < stepNumber) step.classList.add("completed");
  });

  const target = document.getElementById(`step${stepNumber}`);
  if (target) target.classList.add("active-step");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

progressSteps.forEach(step => {
  step.addEventListener("click", () => {
    const targetStep = Number(step.dataset.step);
    const activeStep = document.querySelector(".booking-step.active-step");
    if (!activeStep) return;
    const currentStep = Number(activeStep.id.replace("step", ""));
    if (targetStep < currentStep) showStep(targetStep);
  });
});

/* =====================================================
   CONSULTATION SELECTION
===================================================== */

consultationCards.forEach(card => {
  card.addEventListener("click", () => {
    consultationCards.forEach(item => item.classList.remove("selected"));
    card.classList.add("selected");
    booking.consultationType = card.dataset.type;
    resetSelectedSlot();
  });
});

function resetSelectedSlot() {
  if (booking.bookingId) releaseHold();
  booking.date = null;
  booking.time = null;
  booking.startIso = null;
  booking.displayTime = null;
  selectedCalendarDate = null;
  disableContinueDate();
}

/* =====================================================
   STEP 1 → STEP 2
===================================================== */

document.getElementById("continueToDate").addEventListener("click", async () => {
  updateAppointmentInformation();
  showStep(2);
  updateTimezoneLabels();

  availabilityPromise = loadAvailability(); // hamesha taaza slots
  await availabilityPromise;
  renderCalendar();

  if (availabilityError) {
    selectedDateText.textContent = "Could not load times. Please refresh the page.";
  }
});

function updateAppointmentInformation() {
  const config = consultationConfig[booking.consultationType];

  const appointmentIcon = document.getElementById("appointmentIcon");
  if (appointmentIcon) appointmentIcon.innerHTML = config.icon;

  setText("appointmentTitle", config.appointmentTitle);
  setText("appointmentLocationText", config.locationText);

  const locationElement = document.getElementById("appointmentLocation");
  if (locationElement) {
    locationElement.classList.remove("online-location", "inperson-location");
    locationElement.classList.add(
      booking.consultationType === "online" ? "online-location" : "inperson-location"
    );
  }
}

/* =====================================================
   TIMEZONE
===================================================== */

timezoneSelect.addEventListener("change", () => {
  booking.timezone = timezoneSelect.value;
  booking.timezoneName = timezoneSelect.options[timezoneSelect.selectedIndex].textContent.trim();
  updateTimezoneLabels();
  if (selectedCalendarDate) renderTimeSlots(selectedCalendarDate);
});

function updateTimezoneLabels() {
  calendarTimezone.textContent = booking.timezoneName;
  slotTimezone.textContent = getTimezoneShortName(booking.timezone);
}

/* =====================================================
   CALENDAR
===================================================== */

function renderCalendar() {
  calendarDays.innerHTML = "";

  const today = getToday();
  const year = currentCalendarMonth.getFullYear();
  const month = currentCalendarMonth.getMonth();

  calendarMonth.textContent = currentCalendarMonth.toLocaleDateString("en-AU", {
    month: "long", year: "numeric"
  });

  let firstDay = new Date(year, month, 1).getDay();
  firstDay = firstDay === 0 ? 6 : firstDay - 1;

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPreviousMonth = new Date(year, month, 0).getDate();

  function fillerCell(label) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "calendar-day other-month";
    b.textContent = label;
    b.disabled = true;
    calendarDays.appendChild(b);
  }

  for (let i = firstDay - 1; i >= 0; i--) fillerCell(daysInPreviousMonth - i);

  for (let day = 1; day <= daysInMonth; day++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    button.textContent = day;

    const date = new Date(year, month, day);
    const dateKey = formatDateKey(date);
    const isPast = dateKey < formatDateKey(today);
    const hasSlots = (availability[dateKey] || []).length > 0;

    if (isPast || !hasSlots) {
      button.classList.add(isPast ? "past" : "unavailable");
      button.disabled = true;
    } else {
      button.classList.add("available");
      button.addEventListener("click", () => {
        selectedCalendarDate = new Date(date);
        booking.date = dateKey;
        booking.time = null;
        booking.startIso = null;
        booking.displayTime = null;
        disableContinueDate();
        renderCalendar();
        renderTimeSlots(date);
      });
    }

    if (selectedCalendarDate && dateKey === formatDateKey(selectedCalendarDate)) {
      button.classList.add("selected");
    }

    calendarDays.appendChild(button);
  }

  const totalCells = calendarDays.children.length;
  const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  for (let i = 1; i <= remaining; i++) fillerCell(i);

  const currentMonthKey = today.getFullYear() * 12 + today.getMonth();
  const calendarMonthKey = year * 12 + month;
  document.getElementById("prevMonth").disabled = calendarMonthKey <= currentMonthKey;
}

document.getElementById("nextMonth").addEventListener("click", () => {
  currentCalendarMonth = new Date(
    currentCalendarMonth.getFullYear(), currentCalendarMonth.getMonth() + 1, 1
  );
  renderCalendar();
});

document.getElementById("prevMonth").addEventListener("click", () => {
  const today = getToday();
  const currentMonthKey = today.getFullYear() * 12 + today.getMonth();
  const selectedMonthKey = currentCalendarMonth.getFullYear() * 12 + currentCalendarMonth.getMonth();
  if (selectedMonthKey <= currentMonthKey) return;

  currentCalendarMonth = new Date(
    currentCalendarMonth.getFullYear(), currentCalendarMonth.getMonth() - 1, 1
  );
  renderCalendar();
});

/* =====================================================
   TIME SLOTS
===================================================== */

function emptySlotsMessage(icon, text) {
  timeSlots.innerHTML = `
    <div class="empty-slots">
      <div class="empty-icon">${icon}</div>
      <p>${text}</p>
    </div>`;
}

function renderTimeSlots(date) {
  timeSlots.innerHTML = "";
  selectedDateText.textContent = formatDisplayDate(date);

  const slots = availability[formatDateKey(date)] || [];

  if (slots.length === 0) {
    emptySlotsMessage("⏰", "No appointment times remain for this date. Please select another date.");
    disableContinueDate();
    return;
  }

  slots.forEach(slot => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "time-slot";
    button.textContent = formatTimeInZone(slot.start, booking.timezone);

    if (booking.startIso === slot.start) button.classList.add("selected");

    button.addEventListener("click", () => {
      document.querySelectorAll(".time-slot").forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");

      booking.time = slot.time;
      booking.startIso = slot.start;
      booking.displayTime = button.textContent;
      enableContinueDate();
    });

    timeSlots.appendChild(button);
  });
}

function enableContinueDate() {
  const button = document.getElementById("continueToDetails");
  button.disabled = false;
  button.classList.remove("disabled");
}

function disableContinueDate() {
  const button = document.getElementById("continueToDetails");
  button.disabled = true;
  button.classList.add("disabled");
}

/* =====================================================
   STEP 2 → STEP 3
===================================================== */

document.getElementById("continueToDetails").addEventListener("click", () => {
  if (!booking.startIso) return;
  updateBookingSummary();
  showStep(3);
});

document.querySelectorAll(".back-button").forEach(button => {
  button.addEventListener("click", () => showStep(Number(button.dataset.back)));
});

function updateBookingSummary() {
  const config = consultationConfig[booking.consultationType];

  setText("summaryType", config.title);

  const summaryIcon = document.getElementById("summaryIcon");
  if (summaryIcon) summaryIcon.innerHTML = config.icon;

  setText("summaryDate", formatDateInZone(booking.startIso, booking.timezone));
  setText("summaryTime", formatTimeInZone(booking.startIso, booking.timezone));
  setText("summaryTimezone", booking.timezoneName);
  setText("summaryLocation", config.locationType);
}

/* =====================================================
   STEP 3 → STEP 4
===================================================== */

/* Consumer Guide: pehle link kholo, tabhi tick ho sakta hai */
let consumerGuideOpened = false;
const consumerGuideBox = document.getElementById("consumerGuide");
const consumerGuideLink = document.getElementById("consumerGuideLink");
const consumerGuideHint = document.getElementById("consumerGuideHint");

if (consumerGuideLink) {
  consumerGuideLink.addEventListener("click", () => {
    consumerGuideOpened = true;
    if (consumerGuideHint) consumerGuideHint.hidden = true;
  });
}

if (consumerGuideBox) {
  consumerGuideBox.addEventListener("click", event => {
    if (!consumerGuideOpened) {
      event.preventDefault();
      if (consumerGuideHint) consumerGuideHint.hidden = false;
    }
  });
}

function getValue(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

document.getElementById("continueToReview").addEventListener("click", () => {
  const form = document.getElementById("customerForm");

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  booking.customer = {
    firstName: getValue("firstName"),
    lastName: getValue("lastName"),
    email: getValue("email"),
    phone: getValue("phone"),
    visaType: getValue("visaType"),
    addressLine1: getValue("addressLine1"),
    addressLine2: getValue("addressLine2"),
    city: getValue("city"),
    state: getValue("state"),
    country: getValue("country"),
    postcode: getValue("postcode"),
    hearAboutUs: getValue("hearAboutUs"),
    message: getValue("message"),
    consumerGuide: !!(consumerGuideBox && consumerGuideBox.checked)
  };

  if (booking.bookingId) releaseHold(); // details badle to naya hold banega
  updateReview();
  showPaymentMessage("");
  showStep(4);
});

function updateReview() {
  const config = consultationConfig[booking.consultationType];

  setText("reviewType", config.title);
  setText("reviewDate", formatDateInZone(booking.startIso, booking.timezone));
  setText("reviewTime", formatTimeInZone(booking.startIso, booking.timezone));
  setText("reviewTimezone", booking.timezoneName);
  setText("reviewLocation", config.reviewLocation);
  setText("reviewCustomer", `${booking.customer.firstName} ${booking.customer.lastName}`);
  setText("reviewEmail", booking.customer.email);
}

/* =====================================================
   PAY BUTTON
   1. /api/book/  -> slot hold (pending booking)
   2. /api/pay/   -> Westpac checkout, phir Westpac ke secure page par redirect
   Card details sirf Westpac ke page par daali jaati hain.
===================================================== */

const payButton = document.getElementById("continueToPayment"); // Review step ka button
const payButtonDefaultHtml = payButton.innerHTML;
function resetPayButton() {
  payButton.disabled = false;
  payButton.innerHTML = payButtonDefaultHtml;
}

function showPaymentMessage(text) {
  const el = document.getElementById("paymentMessage");
  if (!el) return;
  el.textContent = text;
  el.hidden = !text;
}

async function startOver(message) {
  alert(message);
  booking.bookingId = null;
  booking.holdToken = null;
  resetPayButton();
  resetSelectedSlot();
  selectedDateText.textContent = "Select a date";
  emptySlotsMessage("🕐", "Select an available date to see appointment times.");
  availabilityPromise = loadAvailability();
  await availabilityPromise;
  renderCalendar();
  showStep(2);
}

payButton.addEventListener("click", async () => {
  payButton.disabled = true;
  payButton.innerHTML = "<span>Processing...</span><span>...</span>";
  showPaymentMessage("");

  try {
    await releasePromise; // purana hold pehle poora free ho

    // 1. Slot hold (agar pehle se hold nahi hai)
    if (!booking.bookingId) {
      const res = await fetch("/api/book/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          start: booking.startIso,
          consultationType: booking.consultationType,
          timezone: booking.timezone,
          customer: booking.customer
        })
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 409) {
        return startOver("Sorry, that time was just taken by someone else. Please choose another time.");
      }
      if (!res.ok) throw new Error(data.error || "Booking failed");
      booking.bookingId = data.bookingId;
      booking.holdToken = data.holdToken;
      if (!data.holdToken) console.warn("No holdToken from /api/book/ - check api/book.js and api/_hold.js are deployed");
      // Hold banate hi yaad rakho, taaki refresh / naye tab par bhi free ho sake
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(booking)); } catch (e) {}
    }

    // 2. Westpac checkout
    const payRes = await fetch("/api/pay/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookingId: booking.bookingId,
        coupon: booking.coupon ? booking.coupon.code : ""
      })
    });
    const payData = await payRes.json().catch(() => ({}));

    // 100% coupon: payment nahi, seedha success
    if (payRes.ok && payData.free) {
      booking.bookingId = null;
      booking.holdToken = null;
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      showSuccess();
      if (payData.result === "processing") {
        setText("successNote", "Your booking is received. We're finalising it and will email your confirmation shortly.");
      }
      return;
    }

    if (payRes.status === 410) {
      return startOver(payData.error || "Your time slot hold has expired. Please choose a time again.");
    }
    if (!payRes.ok || !payData.url) throw new Error(payData.error || "Could not start payment");

    // Wapas aane par summary dikhane ke liye
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(booking)); } catch (e) {}

    window.location.href = payData.url;

  } catch (err) {
    console.error(err);
    // Payment shuru nahi hui: slot turant chhodo, dobara try par naya hold banega
    if (booking.bookingId) releaseHold();
    alert("Something went wrong: " + err.message + ". Please try again.");
    resetPayButton();
  }
});

// Westpac se wapas aane par (?booking=...&result=paid|processing|failed|cancelled)
function handlePaymentReturn() {
  const params = new URLSearchParams(window.location.search);
  const result = params.get("result");
  const returnedId = params.get("booking");
  if (!result || !returnedId) return false;

  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch (e) {}
  if (saved && String(saved.bookingId) === returnedId) Object.assign(booking, saved);
  const haveDetails = !!(saved && booking.startIso);

  history.replaceState(null, "", window.location.pathname);

  if (result === "paid" || result === "processing") {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    if (haveDetails) {
      showSuccess();
    } else {
      steps.forEach(step => step.classList.remove("active-step"));
      progressSteps.forEach(step => step.classList.remove("active", "completed"));
      document.getElementById("successStep").classList.add("active-step");
    }
    if (result === "processing") {
      setText("successNote", "Your payment was received. We're finalising your booking and will email your confirmation shortly.");
    }
    return true;
  }

  // failed / cancelled: hold turant chhodo (slot phir dikhega),
  // review step par wapas; Pay dobara dabane par naya hold banega
  if (saved && saved.bookingId) {
    releasePromise = sendRelease(saved.bookingId, saved.holdToken);
    availabilityPromise = loadAvailability();
  }
  booking.bookingId = null;
  booking.holdToken = null;
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}

  if (haveDetails) {
    updateAppointmentInformation();
    updateBookingSummary();
    updateReview();
    if (booking.coupon && couponInput) {
      couponInput.value = booking.coupon.code;
      couponInput.disabled = true;
      couponApply.textContent = "Remove";
    }
    updatePriceDisplay();
    showStep(4);
    showPaymentMessage(result === "cancelled"
      ? "Payment was cancelled and you have not been charged. You can try again."
      : "Your payment didn't go through and you have not been charged. Please try again or use a different card.");
    return true;
  }
  alert("Your payment didn't go through. Please start your booking again.");
  return false;
}

/* =====================================================
   COUPON
   Server (/api/coupon/) check karta hai; asli amount pay.js decide karta hai.
===================================================== */

function money(cents) {
  return "A$" + (cents / 100).toFixed(2);
}

function updatePriceDisplay() {
  const c = booking.coupon;
  const base = c ? c.baseCents : booking.price * 100;
  const total = c ? c.amountCents : base;
  const bigText = total % 100 === 0 ? "A$" + (total / 100) : money(total);

  setText("priceBig", bigText);
  setText("priceBase", money(base));
  setText("priceTotal", money(total));

  const line = document.getElementById("discountLine");
  if (line) line.hidden = !c;
  if (c) {
    setText("discountLabel", "Coupon " + c.code);
    setText("priceDiscount", "−" + money(c.discountCents));
  }
  setText("payButtonText", total === 0 ? "Confirm Free Booking" : "Pay " + bigText + " Securely");
}

function showCouponMessage(text, ok) {
  const el = document.getElementById("couponMessage");
  if (!el) return;
  el.textContent = text;
  el.hidden = !text;
  el.classList.toggle("ok", !!ok);
}

const couponApply = document.getElementById("couponApply");
const couponInput = document.getElementById("couponInput");

if (couponApply && couponInput) {
  couponApply.addEventListener("click", async () => {
    // Coupon laga hai to button "Remove" ka kaam karta hai
    if (booking.coupon) {
      booking.coupon = null;
      couponInput.value = "";
      couponInput.disabled = false;
      couponApply.textContent = "Apply";
      showCouponMessage("");
      updatePriceDisplay();
      return;
    }

    const code = couponInput.value.trim();
    if (!code) return showCouponMessage("Please enter a coupon code.");

    couponApply.disabled = true;
    try {
      const res = await fetch("/api/coupon/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      const data = await res.json().catch(() => ({}));
      if (!data.valid) {
        showCouponMessage(data.error || "This coupon code is not valid.");
      } else {
        booking.coupon = data;
        couponInput.value = data.code;
        couponInput.disabled = true;
        couponApply.textContent = "Remove";
        showCouponMessage("Coupon applied. You save " + money(data.discountCents) + ".", true);
        updatePriceDisplay();
      }
    } catch (e) {
      showCouponMessage("Could not check the coupon. Please try again.");
    }
    couponApply.disabled = false;
  });

  couponInput.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); couponApply.click(); }
  });
}

/* =====================================================
   SUCCESS
===================================================== */

function showSuccess() {
  steps.forEach(step => step.classList.remove("active-step"));
  progressSteps.forEach(step => step.classList.remove("active", "completed"));
  document.getElementById("successStep").classList.add("active-step");

  const config = consultationConfig[booking.consultationType];
  const time = formatTimeInZone(booking.startIso, booking.timezone);

  setText("successType", config.title);
  setText("successDate", formatDateInZone(booking.startIso, booking.timezone));
  setText("successTime", `${time} · ${getTimezoneShortName(booking.timezone)}`);
  setText("successLocation", config.successLocation);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =====================================================
   INITIALISE
===================================================== */

updateAppointmentInformation();
updateTimezoneLabels();
disableContinueDate();
handlePaymentReturn();
availabilityPromise.then(renderCalendar);

// Westpac page se browser Back dabaya (page cache se aaya): button theek karo
window.addEventListener("pageshow", event => {
  if (event.persisted) resetPayButton();
});
