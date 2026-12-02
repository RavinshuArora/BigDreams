/* =====================================================
   BIG DREAM CONSULTATION BOOKING
   FRONTEND PROTOTYPE
===================================================== */


/* =====================================================
   GLOBAL BOOKING DATA
===================================================== */

const booking = {

  consultationType: "online",

  date: null,

  time: null,

  displayTime: null,

  timezone: "Australia/Perth",

  timezoneName: "Perth — AWST (UTC+8)",

  customer: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    visaType: "",
    message: ""
  },

  price: 101

};


/* =====================================================
   CONSULTATION ICONS
=====================================================

   These SVG icons are used in:

   STEP 2
   - Appointment information

   STEP 3
   - Booking summary

===================================================== */


/* =====================================================
   GOOGLE MEET ICON
===================================================== */

const googleMeetIcon = `

<svg
  class="consultation-svg-icon google-meet-icon"
  viewBox="0 0 48 48"
  width="28"
  height="28"
  aria-hidden="true"
  focusable="false"
  xmlns="http://www.w3.org/2000/svg"
>

  <!-- Blue camera/body section -->
  <path
    d="M8 12h21c2.21 0 4 1.79 4 4v16c0 2.21-1.79 4-4 4H8c-2.21 0-4-1.79-4-4V16c0-2.21 1.79-4 4-4Z"
    fill="#4285F4"
  />

  <!-- Green section -->
  <path
    d="M15 12h14c2.21 0 4 1.79 4 4v16c0 2.21-1.79 4-4 4H15V12Z"
    fill="#34A853"
  />

  <!-- Yellow camera shape -->
  <path
    d="M33 19.5 42 14v20l-9-5.5v-9Z"
    fill="#FBBC04"
  />

  <!-- Red camera tip -->
  <path
    d="M33 19.5 42 14v8.2l-9 5.5v-8.2Z"
    fill="#EA4335"
  />

</svg>

`;


/* =====================================================
   IN-PERSON PERSON ICON
===================================================== */

const personIcon = `

<svg
  class="consultation-svg-icon person-icon"
  viewBox="0 0 48 48"
  width="28"
  height="28"
  aria-hidden="true"
  focusable="false"
  xmlns="http://www.w3.org/2000/svg"
>

  <!-- Head -->
  <circle
    cx="24"
    cy="15"
    r="8"
    fill="currentColor"
  />

  <!-- Body -->
  <path
    d="M10 40c1.7-8.3 6.4-13 14-13s12.3 4.7 14 13H10Z"
    fill="currentColor"
  />

</svg>

`;


/* =====================================================
   CONSULTATION CONFIGURATION
===================================================== */

const consultationConfig = {

  online: {

    title:
      "Online Consultation",

    appointmentTitle:
      "Online Google Meeting",

    icon:
      googleMeetIcon,

    locationType:
      "Online",

    locationText:
      "Google Meet link will be provided by email.",

    reviewLocation:
      "Google Meet",

    successLocation:
      "Google Meet"

  },


  inperson: {

    title:
      "In-Person Consultation",

    appointmentTitle:
      "In-Person Office Consultation",

    icon:
      personIcon,

    locationType:
      "In Person",

    locationText:
      "Big Dream office · 2/3 Lawrence Avenue, West Perth WA 6005",

    reviewLocation:
      "Big Dream Office",

    successLocation:
      "2/3 Lawrence Avenue, West Perth WA 6005"

  }

};


/* =====================================================
   ELEMENTS
===================================================== */

const steps =
  document.querySelectorAll(
    ".booking-step"
  );


const progressSteps =
  document.querySelectorAll(
    ".progress-step"
  );


const consultationCards =
  document.querySelectorAll(
    ".consultation-card"
  );


const timezoneSelect =
  document.getElementById(
    "timezoneSelect"
  );


const calendarDays =
  document.getElementById(
    "calendarDays"
  );


const calendarMonth =
  document.getElementById(
    "calendarMonth"
  );


const calendarTimezone =
  document.getElementById(
    "calendarTimezone"
  );


const selectedDateText =
  document.getElementById(
    "selectedDateText"
  );


const slotTimezone =
  document.getElementById(
    "slotTimezone"
  );


const timeSlots =
  document.getElementById(
    "timeSlots"
  );


/* =====================================================
   CURRENT DATE
===================================================== */

function getToday() {

  return new Date();

}


let currentCalendarMonth =
  new Date(
    getToday().getFullYear(),
    getToday().getMonth(),
    1
  );


let selectedCalendarDate =
  null;


/* =====================================================
   AUSTRALIA BUSINESS HOURS
===================================================== */

const perthTimezone =
  "Australia/Perth";


/* =====================================================
   BUSINESS TIME SLOTS
===================================================== */

const businessSlots = [

  "10:00",
  "10:30",

  "11:00",
  "11:30",

  "12:00",
  "12:30",

  "13:00",
  "13:30",

  "14:00",
  "14:30",

  "15:00",
  "15:30",

  "16:00",
  "16:30"

];


/* =====================================================
   STEP NAVIGATION
===================================================== */

function showStep(stepNumber) {

  steps.forEach(step => {

    step.classList.remove(
      "active-step"
    );

  });


  progressSteps.forEach(
    (step, index) => {

      const stepNumberFromIndex =
        index + 1;


      step.classList.remove(
        "active",
        "completed"
      );


      if (
        stepNumberFromIndex ===
        stepNumber
      ) {

        step.classList.add(
          "active"
        );

      }

      else if (
        stepNumberFromIndex <
        stepNumber
      ) {

        step.classList.add(
          "completed"
        );

      }

    }
  );


  const target =
    document.getElementById(
      `step${stepNumber}`
    );


  if (target) {

    target.classList.add(
      "active-step"
    );

  }


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* =====================================================
   CLICKABLE PROGRESS NAVIGATION
===================================================== */

progressSteps.forEach(step => {

  step.addEventListener(
    "click",
    () => {

      const targetStep =
        Number(
          step.dataset.step
        );


      const activeStep =
        document.querySelector(
          ".booking-step.active-step"
        );


      if (!activeStep) {

        return;

      }


      const currentStep =
        Number(
          activeStep.id.replace(
            "step",
            ""
          )
        );


      if (
        targetStep <
        currentStep
      ) {

        showStep(
          targetStep
        );

      }

    }
  );

});


/* =====================================================
   CONSULTATION SELECTION
===================================================== */

consultationCards.forEach(card => {

  card.addEventListener(
    "click",
    () => {

      consultationCards.forEach(
        item => {

          item.classList.remove(
            "selected"
          );

        }
      );


      card.classList.add(
        "selected"
      );


      booking.consultationType =
        card.dataset.type;


      booking.date =
        null;


      booking.time =
        null;


      booking.displayTime =
        null;


      selectedCalendarDate =
        null;


      disableContinueDate();

    }
  );

});


/* =====================================================
   STEP 1 → STEP 2
===================================================== */

document
  .getElementById(
    "continueToDate"
  )
  .addEventListener(
    "click",
    () => {

      updateAppointmentInformation();

      showStep(2);

      renderCalendar();

      updateTimezoneLabels();

    }
  );


/* =====================================================
   UPDATE APPOINTMENT INFORMATION
===================================================== */

function updateAppointmentInformation() {

  const config =
    consultationConfig[
      booking.consultationType
    ];


  /* =================================================
     STEP 2 — ICON
  ================================================= */

  const appointmentIcon =
    document.getElementById(
      "appointmentIcon"
    );


  if (appointmentIcon) {

    /*
      Clear previous icon first.
      This prevents old SVG from
      remaining when switching
      Online / In-Person.
    */

    appointmentIcon.innerHTML = "";

    appointmentIcon.innerHTML =
      config.icon;

  }


  /* =================================================
     STEP 2 — TITLE
  ================================================= */

  const appointmentTitle =
    document.getElementById(
      "appointmentTitle"
    );


  if (appointmentTitle) {

    appointmentTitle.textContent =
      config.appointmentTitle;

  }


  /* =================================================
     STEP 2 — LOCATION TEXT
  ================================================= */

  const appointmentLocationText =
    document.getElementById(
      "appointmentLocationText"
    );


  if (
    appointmentLocationText
  ) {

    appointmentLocationText.textContent =
      config.locationText;

  }


  /* =================================================
     STEP 2 — LOCATION STYLING
  ================================================= */

  const locationElement =
    document.getElementById(
      "appointmentLocation"
    );


  if (locationElement) {

    locationElement.classList.remove(
      "online-location",
      "inperson-location"
    );


    if (
      booking.consultationType ===
      "online"
    ) {

      locationElement.classList.add(
        "online-location"
      );

    }

    else {

      locationElement.classList.add(
        "inperson-location"
      );

    }

  }

}


/* =====================================================
   TIMEZONE SELECT
===================================================== */

timezoneSelect.addEventListener(
  "change",
  () => {

    booking.timezone =
      timezoneSelect.value;


    booking.timezoneName =
      timezoneSelect
        .options[
          timezoneSelect.selectedIndex
        ]
        .textContent
        .trim();


    updateTimezoneLabels();


    if (
      selectedCalendarDate
    ) {

      renderTimeSlots(
        selectedCalendarDate
      );

    }

  }
);


/* =====================================================
   TIMEZONE LABELS
===================================================== */

function updateTimezoneLabels() {

  calendarTimezone.textContent =
    booking.timezoneName;


  slotTimezone.textContent =
    getTimezoneShortName(
      booking.timezone
    );

}


/* =====================================================
   TIMEZONE SHORT NAME
===================================================== */

function getTimezoneShortName(
  timezone
) {

  const parts =
    new Intl.DateTimeFormat(
      "en-AU",
      {

        timeZone:
          timezone,

        timeZoneName:
          "short"

      }
    )
      .formatToParts(
        new Date()
      );


  const zone =
    parts.find(
      part =>
        part.type ===
        "timeZoneName"
    );


  return zone
    ? zone.value
    : timezone;

}


/* =====================================================
   CALENDAR
===================================================== */

function renderCalendar() {

  calendarDays.innerHTML =
    "";


  const today =
    getToday();


  const year =
    currentCalendarMonth
      .getFullYear();


  const month =
    currentCalendarMonth
      .getMonth();


  calendarMonth.textContent =
    currentCalendarMonth
      .toLocaleDateString(
        "en-AU",
        {

          month:
            "long",

          year:
            "numeric"

        }
      );


  let firstDay =
    new Date(
      year,
      month,
      1
    ).getDay();


  firstDay =
    firstDay === 0
      ? 6
      : firstDay - 1;


  const daysInMonth =
    new Date(
      year,
      month + 1,
      0
    ).getDate();


  const daysInPreviousMonth =
    new Date(
      year,
      month,
      0
    ).getDate();


  /* =================================================
     PREVIOUS MONTH DAYS
  ================================================= */

  for (
    let i = firstDay - 1;
    i >= 0;
    i--
  ) {

    const button =
      document.createElement(
        "button"
      );


    button.type =
      "button";


    button.className =
      "calendar-day other-month";


    button.textContent =
      daysInPreviousMonth -
      i;


    button.disabled =
      true;


    calendarDays.appendChild(
      button
    );

  }


  /* =================================================
     CURRENT MONTH
  ================================================= */

  for (
    let day = 1;
    day <= daysInMonth;
    day++
  ) {

    const button =
      document.createElement(
        "button"
      );


    button.type =
      "button";


    button.className =
      "calendar-day";


    button.textContent =
      day;


    const date =
      new Date(
        year,
        month,
        day
      );


    const dateKey =
      formatDateKey(
        date
      );


    const todayKey =
      formatDateKey(
        today
      );


    const isPast =
      dateKey <
      todayKey;


    const isWeekend =
      date.getDay() === 0 ||
      date.getDay() === 6;


    if (
      isPast ||
      isWeekend
    ) {

      button.classList.add(
        isPast
          ? "past"
          : "unavailable"
      );


      button.disabled =
        true;

    }

    else {

      button.classList.add(
        "available"
      );


      button.addEventListener(
        "click",
        () => {

          selectedCalendarDate =
            new Date(
              date
            );


          booking.date =
            dateKey;


          booking.time =
            null;


          booking.displayTime =
            null;


          renderCalendar();


          renderTimeSlots(
            date
          );

        }
      );

    }


    if (
      selectedCalendarDate &&
      dateKey ===
        formatDateKey(
          selectedCalendarDate
        )
    ) {

      button.classList.add(
        "selected"
      );

    }


    calendarDays.appendChild(
      button
    );

  }


  /* =================================================
     REMAINING CELLS
  ================================================= */

  const totalCells =
    calendarDays.children.length;


  const remaining =
    totalCells % 7 === 0
      ? 0
      : 7 -
        (
          totalCells % 7
        );


  for (
    let i = 1;
    i <= remaining;
    i++
  ) {

    const button =
      document.createElement(
        "button"
      );


    button.type =
      "button";


    button.className =
      "calendar-day other-month";


    button.textContent =
      i;


    button.disabled =
      true;


    calendarDays.appendChild(
      button
    );

  }


  /* =================================================
     PREVIOUS MONTH CONTROL
  ================================================= */

  const currentMonthKey =
    today.getFullYear() *
      12 +
    today.getMonth();


  const calendarMonthKey =
    year *
      12 +
    month;


  document.getElementById(
    "prevMonth"
  ).disabled =
    calendarMonthKey <=
    currentMonthKey;

}


/* =====================================================
   FORMAT DATE KEY
===================================================== */

function formatDateKey(
  date
) {

  const year =
    date.getFullYear();


  const month =
    String(
      date.getMonth() + 1
    )
      .padStart(
        2,
        "0"
      );


  const day =
    String(
      date.getDate()
    )
      .padStart(
        2,
        "0"
      );


  return `${year}-${month}-${day}`;

}


/* =====================================================
   FORMAT DISPLAY DATE
===================================================== */

function formatDisplayDate(
  date
) {

  return date.toLocaleDateString(
    "en-AU",
    {

      weekday:
        "long",

      day:
        "numeric",

      month:
        "long",

      year:
        "numeric"

    }
  );

}


/* =====================================================
   RENDER TIME SLOTS
===================================================== */

function renderTimeSlots(
  date
) {

  timeSlots.innerHTML =
    "";


  selectedDateText.textContent =
    formatDisplayDate(
      date
    );


  const todayKey =
    formatDateKey(
      getToday()
    );


  const selectedDateKey =
    formatDateKey(
      date
    );


  let availableSlots =
    [
      ...businessSlots
    ];


  /* -----------------------------------------------
     TODAY → REMOVE PASSED TIMES
  ----------------------------------------------- */

  if (
    selectedDateKey ===
    todayKey
  ) {

    const currentPerthTime =
      getCurrentTimeInTimezone(
        perthTimezone
      );


    availableSlots =
      availableSlots.filter(
        slot =>
          slot >
          currentPerthTime
      );

  }


  /* -----------------------------------------------
     NO SLOTS
  ----------------------------------------------- */

  if (
    availableSlots.length ===
    0
  ) {

    timeSlots.innerHTML = `

      <div class="empty-slots">

        <div class="empty-icon">
          ⏰
        </div>

        <p>
          No appointment times remain
          for this date. Please select
          another date.
        </p>

      </div>

    `;


    disableContinueDate();


    return;

  }


  /* -----------------------------------------------
     CREATE TIME SLOTS
  ----------------------------------------------- */

  availableSlots.forEach(
    perthTime => {

      const button =
        document.createElement(
          "button"
        );


      button.type =
        "button";


      button.className =
        "time-slot";


      const convertedTime =
        convertPerthTimeToTimezone(
          date,
          perthTime,
          booking.timezone
        );


      button.textContent =
        convertedTime;


      button.dataset.perthTime =
        perthTime;


      if (
        booking.time ===
        perthTime
      ) {

        button.classList.add(
          "selected"
        );

      }


      button.addEventListener(
        "click",
        () => {

          document
            .querySelectorAll(
              ".time-slot"
            )
            .forEach(
              item =>
                item.classList.remove(
                  "selected"
                )
            );


          button.classList.add(
            "selected"
          );


          booking.time =
            perthTime;


          booking.displayTime =
            convertedTime;


          enableContinueDate();

        }
      );


      timeSlots.appendChild(
        button
      );

    }
  );

}


/* =====================================================
   CURRENT TIME IN TIMEZONE
===================================================== */

function getCurrentTimeInTimezone(
  timezone
) {

  const parts =
    new Intl.DateTimeFormat(
      "en-AU",
      {

        timeZone:
          timezone,

        hour:
          "2-digit",

        minute:
          "2-digit",

        hour12:
          false

      }
    )
      .formatToParts(
        new Date()
      );


  let hour =
    parts.find(
      p =>
        p.type ===
        "hour"
    ).value;


  const minute =
    parts.find(
      p =>
        p.type ===
        "minute"
    ).value;


  if (
    hour === "24"
  ) {

    hour =
      "00";

  }


  return `${hour}:${minute}`;

}


/* =====================================================
   CONVERT PERTH TIME TO CUSTOMER TIMEZONE
===================================================== */

function convertPerthTimeToTimezone(
  date,
  time,
  targetTimezone
) {

  const [
    hour,
    minute
  ] =
    time
      .split(":")
      .map(Number);


  const roughUtc =
    Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      hour,
      minute
    );


  const roughDate =
    new Date(
      roughUtc
    );


  const perthParts =
    new Intl.DateTimeFormat(
      "en-US",
      {

        timeZone:
          perthTimezone,

        year:
          "numeric",

        month:
          "2-digit",

        day:
          "2-digit",

        hour:
          "2-digit",

        minute:
          "2-digit",

        hour12:
          false

      }
    )
      .formatToParts(
        roughDate
      );


  const getPart =
    type =>
      Number(
        perthParts.find(
          p =>
            p.type ===
            type
        ).value
      );


  const perthYear =
    getPart(
      "year"
    );


  const perthMonth =
    getPart(
      "month"
    ) - 1;


  const perthDay =
    getPart(
      "day"
    );


  const perthHour =
    getPart(
      "hour"
    );


  const perthMinute =
    getPart(
      "minute"
    );


  const perthAsUTC =
    Date.UTC(
      perthYear,
      perthMonth,
      perthDay,
      perthHour,
      perthMinute
    );


  const offset =
    perthAsUTC -
    roughUtc;


  const actualUtc =
    roughUtc -
    offset;


  const finalDate =
    new Date(
      actualUtc
    );


  return finalDate.toLocaleTimeString(
    "en-AU",
    {

      timeZone:
        targetTimezone,

      hour:
        "numeric",

      minute:
        "2-digit",

      hour12:
        true

    }
  );

}


/* =====================================================
   ENABLE / DISABLE CONTINUE
===================================================== */

function enableContinueDate() {

  const button =
    document.getElementById(
      "continueToDetails"
    );


  button.disabled =
    false;


  button.classList.remove(
    "disabled"
  );

}


function disableContinueDate() {

  const button =
    document.getElementById(
      "continueToDetails"
    );


  button.disabled =
    true;


  button.classList.add(
    "disabled"
  );

}


/* =====================================================
   NEXT MONTH
===================================================== */

document
  .getElementById(
    "nextMonth"
  )
  .addEventListener(
    "click",
    () => {

      currentCalendarMonth =
        new Date(
          currentCalendarMonth.getFullYear(),
          currentCalendarMonth.getMonth() + 1,
          1
        );


      renderCalendar();

    }
  );


/* =====================================================
   PREVIOUS MONTH
===================================================== */

document
  .getElementById(
    "prevMonth"
  )
  .addEventListener(
    "click",
    () => {

      const today =
        getToday();


      const currentMonthKey =
        today.getFullYear() *
          12 +
        today.getMonth();


      const selectedMonthKey =
        currentCalendarMonth.getFullYear() *
          12 +
        currentCalendarMonth.getMonth();


      if (
        selectedMonthKey <=
        currentMonthKey
      ) {

        return;

      }


      currentCalendarMonth =
        new Date(
          currentCalendarMonth.getFullYear(),
          currentCalendarMonth.getMonth() - 1,
          1
        );


      renderCalendar();

    }
  );


/* =====================================================
   STEP 2 → STEP 3
===================================================== */

document
  .getElementById(
    "continueToDetails"
  )
  .addEventListener(
    "click",
    () => {

      if (
        !booking.date ||
        !booking.time
      ) {

        return;

      }


      updateBookingSummary();

      showStep(3);

    }
  );


/* =====================================================
   BACK BUTTONS
===================================================== */

document
  .querySelectorAll(
    ".back-button"
  )
  .forEach(
    button => {

      button.addEventListener(
        "click",
        () => {

          const back =
            Number(
              button.dataset.back
            );


          showStep(
            back
          );

        }
      );

    }
  );


/* =====================================================
   UPDATE BOOKING SUMMARY
===================================================== */

function updateBookingSummary() {

  const config =
    consultationConfig[
      booking.consultationType
    ];


  const dateObject =
    parseDateKey(
      booking.date
    );


  const displayDate =
    formatDisplayDate(
      dateObject
    );


  const displayTime =
    convertPerthTimeToTimezone(
      dateObject,
      booking.time,
      booking.timezone
    );


  /* -----------------------------------------------
     STEP 3 — TYPE
  ----------------------------------------------- */

  document.getElementById(
    "summaryType"
  ).textContent =
    config.title;


  /* -----------------------------------------------
     STEP 3 — ICON
  ----------------------------------------------- */

  const summaryIcon =
    document.getElementById(
      "summaryIcon"
    );


  if (summaryIcon) {

    /*
      Remove previous icon first
    */

    summaryIcon.innerHTML = "";

    /*
      Insert correct icon:

      Online
        → Google Meet logo

      In Person
        → Person icon
    */

    summaryIcon.innerHTML =
      config.icon;

  }


  /* -----------------------------------------------
     STEP 3 — DATE
  ----------------------------------------------- */

  document.getElementById(
    "summaryDate"
  ).textContent =
    displayDate;


  /* -----------------------------------------------
     STEP 3 — TIME
  ----------------------------------------------- */

  document.getElementById(
    "summaryTime"
  ).textContent =
    displayTime;


  /* -----------------------------------------------
     STEP 3 — TIMEZONE
  ----------------------------------------------- */

  document.getElementById(
    "summaryTimezone"
  ).textContent =
    booking.timezoneName;


  /* -----------------------------------------------
     STEP 3 — LOCATION
  ----------------------------------------------- */

  document.getElementById(
    "summaryLocation"
  ).textContent =
    config.locationType;

}


/* =====================================================
   PARSE DATE KEY
===================================================== */

function parseDateKey(
  dateKey
) {

  const [
    year,
    month,
    day
  ] =
    dateKey
      .split("-")
      .map(Number);


  return new Date(
    year,
    month - 1,
    day
  );

}


/* =====================================================
   CUSTOMER FORM → REVIEW
===================================================== */

document
  .getElementById(
    "continueToReview"
  )
  .addEventListener(
    "click",
    () => {

      const form =
        document.getElementById(
          "customerForm"
        );


      if (
        !form.checkValidity()
      ) {

        form.reportValidity();

        return;

      }


      booking.customer.firstName =
        document.getElementById(
          "firstName"
        ).value.trim();


      booking.customer.lastName =
        document.getElementById(
          "lastName"
        ).value.trim();


      booking.customer.email =
        document.getElementById(
          "email"
        ).value.trim();


      booking.customer.phone =
        document.getElementById(
          "phone"
        ).value.trim();


      booking.customer.visaType =
        document.getElementById(
          "visaType"
        ).value;


      booking.customer.message =
        document.getElementById(
          "message"
        ).value.trim();


      updateReview();

      showStep(4);

    }
  );


/* =====================================================
   UPDATE REVIEW
===================================================== */

function updateReview() {

  const config =
    consultationConfig[
      booking.consultationType
    ];


  const dateObject =
    parseDateKey(
      booking.date
    );


  const displayDate =
    formatDisplayDate(
      dateObject
    );


  const displayTime =
    convertPerthTimeToTimezone(
      dateObject,
      booking.time,
      booking.timezone
    );


  document.getElementById(
    "reviewType"
  ).textContent =
    config.title;


  document.getElementById(
    "reviewDate"
  ).textContent =
    displayDate;


  document.getElementById(
    "reviewTime"
  ).textContent =
    displayTime;


  document.getElementById(
    "reviewTimezone"
  ).textContent =
    booking.timezoneName;


  document.getElementById(
    "reviewLocation"
  ).textContent =
    config.reviewLocation;


  document.getElementById(
    "reviewCustomer"
  ).textContent =
    `${booking.customer.firstName} ${booking.customer.lastName}`;


  document.getElementById(
    "reviewEmail"
  ).textContent =
    booking.customer.email;

}


/* =====================================================
   STEP 4 → PAYMENT
===================================================== */

document
  .getElementById(
    "continueToPayment"
  )
  .addEventListener(
    "click",
    () => {

      const config =
        consultationConfig[
          booking.consultationType
        ];


      const dateObject =
        parseDateKey(
          booking.date
        );


      const displayDate =
        formatDisplayDate(
          dateObject
        );


      const displayTime =
        convertPerthTimeToTimezone(
          dateObject,
          booking.time,
          booking.timezone
        );


      document.getElementById(
        "paymentSummaryType"
      ).textContent =
        config.title;


      document.getElementById(
        "paymentSummaryDate"
      ).textContent =
        displayDate;


      document.getElementById(
        "paymentSummaryTime"
      ).textContent =
        `${displayTime} · ${booking.timezoneName}`;


      document.getElementById(
        "paymentSummaryLocation"
      ).textContent =
        config.reviewLocation;


      showStep(5);

    }
  );


/* =====================================================
   DEMO PAYMENT
===================================================== */

document
  .getElementById(
    "payButton"
  )
  .addEventListener(
    "click",
    () => {

      const button =
        document.getElementById(
          "payButton"
        );


      button.disabled =
        true;


      button.innerHTML = `

        <span>
          Processing payment...
        </span>

        <span>
          ...
        </span>

      `;


      setTimeout(
        () => {

          showSuccess();

        },
        1200
      );

    }
  );


/* =====================================================
   SUCCESS
===================================================== */

function showSuccess() {

  steps.forEach(
    step => {

      step.classList.remove(
        "active-step"
      );

    }
  );


  progressSteps.forEach(
    step => {

      step.classList.remove(
        "active",
        "completed"
      );

    }
  );


  document
    .getElementById(
      "successStep"
    )
    .classList.add(
      "active-step"
    );


  const config =
    consultationConfig[
      booking.consultationType
    ];


  const dateObject =
    parseDateKey(
      booking.date
    );


  const displayDate =
    formatDisplayDate(
      dateObject
    );


  const displayTime =
    convertPerthTimeToTimezone(
      dateObject,
      booking.time,
      booking.timezone
    );


  document.getElementById(
    "successType"
  ).textContent =
    config.title;


  document.getElementById(
    "successDate"
  ).textContent =
    displayDate;


  document.getElementById(
    "successTime"
  ).textContent =
    `${displayTime} · ${getTimezoneShortName(
      booking.timezone
    )}`;


  document.getElementById(
    "successLocation"
  ).textContent =
    config.successLocation;


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* =====================================================
   INITIALISE
===================================================== */

updateAppointmentInformation();

updateTimezoneLabels();

renderCalendar();

disableContinueDate();
