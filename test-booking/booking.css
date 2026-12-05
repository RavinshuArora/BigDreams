:root {
  --navy: #102f50;
  --navy-dark: #0b2340;
  --navy-light: #21496f;

  --gold: #c79a4d;
  --gold-dark: #ad813b;
  --gold-light: #ead7ae;

  --orange: #f28c28;

  --text: #16202b;
  --muted: #667487;
  --light-text: #8a96a5;

  --border: #e4e9ef;
  --bg: #f5f7fa;
  --white: #ffffff;

  --green: #18865b;
  --green-light: #e9f7f0;

  --shadow:
    0 25px 80px rgba(16, 47, 80, 0.10);

  --radius: 24px;
}


/* ======================================================
   RESET
====================================================== */

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: "Inter", sans-serif;
  background:
    radial-gradient(
      circle at top left,
      rgba(242, 140, 40, 0.06),
      transparent 32%
    ),
    var(--bg);
  color: var(--text);
  min-height: 100vh;
}

button,
input,
textarea,
select {
  font: inherit;
}

button {
  border: 0;
}

button:focus-visible,
input:focus-visible,
textarea:focus-visible,
select:focus-visible {
  outline: 3px solid rgba(242, 140, 40, 0.20);
  outline-offset: 2px;
}


/* ======================================================
   PAGE
====================================================== */

.booking-page {
  width: 100%;
  min-height: 100vh;
}


/* ======================================================
   HEADER
====================================================== */

.booking-header {
  width: min(1180px, calc(100% - 40px));
  margin: 28px auto 20px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 20px;
}

.booking-brand {
  display: flex;
  align-items: center;
  gap: 13px;
}

.booking-brand img {
  width: 54px;
  height: 54px;
  object-fit: contain;
}

.booking-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.booking-brand-text span {
  color: var(--navy);
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.booking-brand-text small {
  margin-top: 5px;
  color: var(--muted);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.secure-badge {
  display: flex;
  align-items: center;
  gap: 8px;

  padding: 9px 14px;

  background: rgba(255, 255, 255, 0.85);
  border: 1px solid var(--border);

  border-radius: 999px;

  color: var(--muted);
  font-size: 12px;
  font-weight: 600;

  box-shadow: 0 8px 30px rgba(16, 47, 80, 0.05);
}

.secure-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 0 4px rgba(24, 134, 91, 0.10);
}


/* ======================================================
   PROGRESS
====================================================== */

.progress-wrapper {
  width: min(1000px, calc(100% - 50px));
  margin: 48px auto 26px;

  display: flex;
  align-items: center;
}

.progress-step {
  display: flex;
  align-items: center;
  gap: 9px;

  color: #9aa5b1;

  font-size: 11px;
  font-weight: 700;

  white-space: nowrap;
}

.step-circle {
  width: 30px;
  height: 30px;

  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid #dce2e9;
  background: #fff;

  color: #8d98a6;

  font-size: 11px;
  font-weight: 800;

  transition: all 0.25s ease;
}

.progress-step.active {
  color: var(--navy);
}

.progress-step.active .step-circle {
  color: #fff;
  background: var(--navy);
  border-color: var(--navy);
  box-shadow: 0 6px 18px rgba(16, 47, 80, 0.18);
}

.progress-line {
  height: 1px;
  flex: 1;
  min-width: 25px;
  margin: 0 10px;
  background: #dce2e9;
}


/* ======================================================
   MAIN CONTAINER
====================================================== */

.booking-container {
  width: min(1100px, calc(100% - 40px));
  margin: 0 auto 40px;

  background: var(--white);

  border-radius: var(--radius);

  border: 1px solid rgba(16, 47, 80, 0.07);

  box-shadow: var(--shadow);

  overflow: hidden;
}

.booking-step {
  display: none;
  padding: 50px 52px 54px;
}

.booking-step.active-step {
  display: block;
}


/* ======================================================
   EYEBROW
====================================================== */

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  color: var(--orange);

  font-size: 10px;
  font-weight: 800;

  letter-spacing: 0.16em;

  margin-bottom: 12px;
}

.eyebrow::before {
  content: "";
  width: 22px;
  height: 2px;
  background: var(--orange);
}


/* ======================================================
   INTRO
====================================================== */

.intro {
  max-width: 920px;
}

.intro h1,
.step-heading h1 {
  color: var(--navy);
  font-size: clamp(28px, 4vw, 44px);
  line-height: 1.08;
  letter-spacing: -0.035em;
  font-weight: 800;
}

.intro > p {
  max-width: 850px;
  margin-top: 18px;

  color: var(--muted);
  font-size: 14px;
  line-height: 1.85;
}

.intro h2 {
  margin-top: 35px;

  color: var(--navy);
  font-size: 20px;
  font-weight: 800;
}

.intro h2 + p {
  margin-top: 10px;
}


/* ======================================================
   CONSULTATION GRID
====================================================== */

.consultation-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  margin-top: 30px;
}

.consultation-card {
  position: relative;

  min-height: 235px;

  padding: 26px;

  border: 1.5px solid var(--border);
  border-radius: 18px;

  background: #fff;

  cursor: pointer;

  transition:
    transform 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease,
    background 0.22s ease;
}

.consultation-card:hover {
  transform: translateY(-3px);
  border-color: #c9d3de;
  box-shadow: 0 16px 45px rgba(16, 47, 80, 0.08);
}

.consultation-card.selected {
  border-color: var(--navy);
  background:
    linear-gradient(
      145deg,
      #ffffff 0%,
      #f8fafc 100%
    );
  box-shadow:
    0 14px 40px rgba(16, 47, 80, 0.10),
    inset 0 0 0 1px rgba(16, 47, 80, 0.05);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.option-icon {
  width: 46px;
  height: 46px;

  display: flex;
  align-items: center;
  justify-content: center;

  color: var(--navy);

  background: #f0f4f8;

  border-radius: 13px;

  transition: all 0.2s ease;
}

.option-icon svg {
  width: 23px;
  height: 23px;
}

.consultation-card.selected .option-icon {
  color: #fff;
  background: var(--navy);
}

.selected-check {
  width: 25px;
  height: 25px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  background: #e9eef3;
  color: transparent;

  font-size: 12px;
  font-weight: 900;
}

.consultation-card.selected .selected-check {
  color: #fff;
  background: var(--orange);
}

.card-content {
  margin-top: 22px;
}

.card-label {
  display: inline-flex;

  padding: 5px 8px;

  border-radius: 999px;

  background: #f6f7f9;

  color: #7a8795;

  font-size: 8px;
  font-weight: 800;
  letter-spacing: 0.13em;
}

.consultation-card.selected .card-label {
  color: var(--orange);
  background: rgba(242, 140, 40, 0.10);
}

.card-content h2 {
  margin-top: 11px;

  color: var(--navy);

  font-size: 20px;
  font-weight: 800;
}

.card-content p {
  max-width: 470px;

  margin-top: 9px;

  color: var(--muted);

  font-size: 12px;
  line-height: 1.7;
}

.card-meta {
  margin-top: 17px;

  color: var(--muted);

  font-size: 12px;
}

.card-meta strong {
  color: var(--navy);
}


/* ======================================================
   CONSULTANT STRIP
====================================================== */

.consultant-strip {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;

  gap: 17px;

  margin-top: 22px;

  padding: 18px 20px;

  border: 1px solid var(--border);

  border-radius: 17px;

  background:
    linear-gradient(
      100deg,
      #fbfcfd,
      #ffffff
    );
}

.consultant-avatar {
  position: relative;

  width: 58px;
  height: 58px;

  flex: 0 0 auto;

  overflow: hidden;

  border-radius: 50%;

  background: #eef2f5;

  display: flex;
  align-items: center;
  justify-content: center;
}

.consultant-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-fallback {
  position: absolute;

  color: var(--navy);

  font-size: 15px;
  font-weight: 800;
}

.consultant-info {
  min-width: 0;
}

.small-label {
  display: block;

  color: #8b96a3;

  font-size: 9px;
  font-weight: 800;

  letter-spacing: 0.12em;
}

.consultant-info > strong {
  display: block;

  margin-top: 5px;

  color: var(--navy);

  font-size: 14px;
}

.consultant-info p {
  margin-top: 5px;

  color: var(--muted);

  font-size: 10px;
  line-height: 1.6;
}

.fee-box {
  text-align: right;
}

.fee-box span {
  display: block;

  color: #8b96a3;

  font-size: 8px;
  font-weight: 800;

  letter-spacing: 0.12em;
}

.fee-box strong {
  display: block;

  margin-top: 5px;

  color: var(--navy);

  font-size: 21px;
}


/* ======================================================
   BUTTONS
====================================================== */

.primary-button {
  width: 100%;
  min-height: 54px;

  margin-top: 28px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 19px 0 22px;

  border-radius: 12px;

  color: #fff;

  background:
    linear-gradient(
      100deg,
      var(--navy-dark),
      var(--navy)
    );

  font-size: 12px;
  font-weight: 800;

  cursor: pointer;

  box-shadow:
    0 12px 25px rgba(16, 47, 80, 0.16);

  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    opacity 0.2s ease;
}

.primary-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow:
    0 16px 32px rgba(16, 47, 80, 0.22);
}

.primary-button .arrow {
  font-size: 18px;
  font-weight: 400;
}

.primary-button.disabled,
.primary-button:disabled {
  opacity: 0.42;
  cursor: not-allowed;
  box-shadow: none;
}

.secure-note {
  margin-top: 13px;

  display: flex;
  justify-content: center;
  gap: 7px;

  color: #8994a1;

  font-size: 10px;
}


/* ======================================================
   STEP HEADING
====================================================== */

.step-heading {
  position: relative;

  display: flex;
  align-items: flex-start;

  gap: 20px;

  margin-bottom: 27px;
}

.step-heading-content {
  flex: 1;
}

.back-button {
  flex: 0 0 auto;

  margin-top: 5px;

  padding: 8px 0;

  background: transparent;

  color: var(--muted);

  font-size: 11px;
  font-weight: 700;

  cursor: pointer;

  transition: color 0.2s ease;
}

.back-button:hover {
  color: var(--navy);
}

.step-heading p {
  margin-top: 12px;

  color: var(--muted);

  font-size: 13px;
  line-height: 1.7;
}


/* ======================================================
   APPOINTMENT INFO
====================================================== */

.appointment-info {
  margin-top: 18px;

  padding: 18px 20px;

  border: 1px solid #e3e8ee;

  border-radius: 15px;

  background:
    linear-gradient(
      135deg,
      #fbfcfd 0%,
      #f7f9fb 100%
    );
}

.appointment-title {
  display: flex;
  align-items: center;
  gap: 9px;

  color: var(--navy);

  font-size: 13px;
}

.appointment-title span {
  width: 28px;
  height: 28px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 8px;

  color: #fff;

  background: var(--navy);

  font-size: 11px;
}

.appointment-credentials {
  margin-top: 10px;

  display: flex;
  flex-wrap: wrap;
  gap: 7px;

  color: var(--muted);

  font-size: 10px;
  font-weight: 600;
}

.info-separator {
  color: #c0c7d0;
}

.appointment-meta {
  margin-top: 12px;

  display: flex;
  align-items: center;
  gap: 8px;

  color: var(--navy);

  font-size: 11px;
  font-weight: 800;
}

.meta-separator {
  color: #a4adb7;
}

.appointment-location {
  display: flex;
  align-items: flex-start;
  gap: 8px;

  margin-top: 12px;

  padding-top: 12px;

  border-top: 1px dashed #dbe1e8;

  color: var(--muted);

  font-size: 10px;
  line-height: 1.5;
}

.location-icon {
  color: var(--orange);
  font-weight: 800;
}


/* ======================================================
   TIMEZONE
====================================================== */

.timezone-card {
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 20px;

  padding: 17px 18px;

  border: 1px solid var(--border);

  border-radius: 15px;

  background: #fff;

  margin-bottom: 20px;
}

.timezone-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.timezone-icon {
  width: 40px;
  height: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 11px;

  background: #f1f5f8;

  font-size: 17px;
}

.timezone-title > div:last-child {
  display: flex;
  flex-direction: column;
}

.timezone-title span {
  color: #8a95a2;

  font-size: 8px;
  font-weight: 800;

  letter-spacing: 0.13em;
}

.timezone-title strong {
  margin-top: 4px;

  color: var(--navy);

  font-size: 11px;
}

.timezone-select-wrapper {
  min-width: 260px;
}

.timezone-select-wrapper select {
  width: 100%;

  min-height: 42px;

  padding: 0 13px;

  border: 1px solid #dce3ea;

  border-radius: 9px;

  background: #fff;

  color: var(--navy);

  font-size: 11px;
  font-weight: 600;

  cursor: pointer;
}


/* ======================================================
   CALENDAR + SLOTS
====================================================== */

.booking-selection {
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;

  border: 1px solid var(--border);

  border-radius: 18px;

  overflow: hidden;

  background: #fff;
}

.calendar-panel {
  padding: 24px;

  border-right: 1px solid var(--border);
}

.calendar-header {
  display: grid;
  grid-template-columns: 38px 1fr 38px;
  align-items: center;

  gap: 10px;

  text-align: center;
}

.calendar-month-info h2 {
  color: var(--navy);

  font-size: 15px;
  font-weight: 800;
}

.calendar-month-info span {
  display: block;

  margin-top: 5px;

  color: #8b96a3;

  font-size: 9px;
}

.month-button {
  width: 34px;
  height: 34px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid var(--border);

  border-radius: 9px;

  color: var(--navy);

  background: #fff;

  font-size: 22px;
  line-height: 1;

  cursor: pointer;

  transition: all 0.2s ease;
}

.month-button:hover:not(:disabled) {
  border-color: var(--navy);
  background: #f5f7f9;
}

.month-button:disabled {
  color: #c4cbd3;
  cursor: not-allowed;
  background: #fafbfc;
}

.weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);

  margin-top: 23px;
  margin-bottom: 10px;
}

.weekdays span {
  text-align: center;

  color: #9aa4b0;

  font-size: 8px;
  font-weight: 800;

  letter-spacing: 0.08em;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);

  gap: 6px;
}

.calendar-day {
  aspect-ratio: 1 / 1;

  min-width: 0;

  border-radius: 9px;

  border: 1px solid transparent;

  background: transparent;

  color: var(--navy);

  font-size: 11px;
  font-weight: 700;

  cursor: pointer;

  transition:
    background 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}

.calendar-day:hover:not(:disabled) {
  border-color: rgba(242, 140, 40, 0.45);
  background: rgba(242, 140, 40, 0.08);
}

.calendar-day.available {
  color: var(--navy);
}

.calendar-day.selected {
  color: #fff;

  background: var(--navy);

  border-color: var(--navy);

  box-shadow: 0 6px 14px rgba(16, 47, 80, 0.18);
}

.calendar-day.past,
.calendar-day.unavailable {
  color: #c3cbd4;

  background: #fafbfc;

  cursor: not-allowed;
}

.calendar-day.other-month {
  color: #d0d6dd;
  cursor: default;
  background: transparent;
}

.calendar-legend {
  display: flex;
  align-items: center;
  gap: 18px;

  margin-top: 20px;

  color: #8994a1;

  font-size: 9px;
}

.calendar-legend span {
  display: flex;
  align-items: center;
  gap: 6px;
}

.legend {
  width: 7px;
  height: 7px;

  display: inline-block;

  border-radius: 50%;
}

.legend.available {
  background: var(--navy);
}

.legend.unavailable {
  background: #cbd2da;
}


/* ======================================================
   SLOTS
====================================================== */

.slots-panel {
  padding: 24px;

  background:
    linear-gradient(
      180deg,
      #fcfdfe 0%,
      #ffffff 100%
    );
}

.slots-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;

  gap: 10px;
}

.slots-header h3 {
  margin-top: 6px;

  color: var(--navy);

  font-size: 14px;
  line-height: 1.4;
}

.timezone-mini {
  display: inline-flex;
  align-items: center;

  padding: 6px 8px;

  border-radius: 999px;

  background: #f1f4f7;

  color: #75818e;

  font-size: 8px;
  font-weight: 800;

  letter-spacing: 0.06em;
}

.time-slots {
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  gap: 8px;

  margin-top: 18px;

  max-height: 330px;
  overflow-y: auto;

  padding-right: 3px;
}

.time-slots::-webkit-scrollbar {
  width: 4px;
}

.time-slots::-webkit-scrollbar-thumb {
  background: #d6dde5;
  border-radius: 10px;
}

.time-slot {
  min-height: 42px;

  border: 1px solid #dce3ea;

  border-radius: 9px;

  background: #fff;

  color: var(--navy);

  font-size: 11px;
  font-weight: 700;

  cursor: pointer;

  transition:
    border-color 0.18s ease,
    background 0.18s ease,
    color 0.18s ease,
    transform 0.18s ease;
}

.time-slot:hover {
  transform: translateY(-1px);

  border-color: var(--orange);

  background: rgba(242, 140, 40, 0.06);
}

.time-slot.selected {
  color: #fff;

  background: var(--navy);

  border-color: var(--navy);

  box-shadow: 0 7px 16px rgba(16, 47, 80, 0.16);
}

.empty-slots {
  min-height: 220px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  text-align: center;

  padding: 25px;

  color: #909ba7;
}

.empty-icon {
  width: 44px;
  height: 44px;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-bottom: 11px;

  border-radius: 50%;

  background: #f2f5f7;

  font-size: 17px;
}

.empty-slots p {
  max-width: 210px;

  font-size: 10px;
  line-height: 1.7;
}


/* ======================================================
   DETAILS
====================================================== */

.details-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 310px;

  gap: 28px;

  align-items: start;
}

.details-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 7px;

  color: var(--navy);

  font-size: 10px;
  font-weight: 800;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;

  border: 1px solid #dce3ea;

  border-radius: 9px;

  background: #fff;

  color: var(--text);

  font-size: 11px;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.form-group input,
.form-group select {
  height: 45px;
  padding: 0 13px;
}

.form-group textarea {
  padding: 12px 13px;
  resize: vertical;
  min-height: 115px;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #a4adb7;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;

  border-color: rgba(16, 47, 80, 0.55);

  box-shadow:
    0 0 0 3px rgba(16, 47, 80, 0.06);
}

.checkbox-row {
  display: flex;
  align-items: flex-start;

  gap: 9px;

  margin-top: 1px;

  color: var(--muted);

  font-size: 9px;
  line-height: 1.6;

  cursor: pointer;
}

.checkbox-row input {
  width: 14px;
  height: 14px;

  margin-top: 1px;

  accent-color: var(--navy);

  flex: 0 0 auto;
}


/* ======================================================
   BOOKING SUMMARY
====================================================== */

.booking-summary {
  position: sticky;
  top: 20px;

  padding: 22px;

  border: 1px solid var(--border);

  border-radius: 17px;

  background:
    linear-gradient(
      150deg,
      #fbfcfd,
      #ffffff
    );
}

.summary-title {
  display: block;

  color: #7e8996;

  font-size: 9px;
  font-weight: 800;

  letter-spacing: 0.13em;
}

.summary-consultation {
  display: flex;
  align-items: center;

  gap: 11px;

  margin-top: 17px;
  margin-bottom: 20px;
}

.summary-icon {
  width: 37px;
  height: 37px;

  display: flex;
  align-items: center;
  justify-content: center;

  flex: 0 0 auto;

  border-radius: 10px;

  background: var(--navy);

  color: #fff;

  font-size: 12px;
}

.summary-consultation strong {
  display: block;

  color: var(--navy);

  font-size: 11px;
}

.summary-consultation span {
  display: block;

  margin-top: 4px;

  color: #8a95a1;

  font-size: 9px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;

  gap: 15px;

  padding: 10px 0;

  border-bottom: 1px solid #edf0f3;
}

.summary-row span {
  color: #8994a1;

  font-size: 9px;
}

.summary-row strong {
  max-width: 170px;

  color: var(--navy);

  font-size: 9px;

  text-align: right;
}

.summary-divider {
  height: 1px;
  margin: 17px 0;

  background: #e6ebef;
}

.summary-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.summary-total span {
  color: var(--muted);

  font-size: 10px;
  font-weight: 700;
}

.summary-total strong {
  color: var(--navy);

  font-size: 19px;
  font-weight: 800;
}


/* ======================================================
   REVIEW
====================================================== */

.review-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 285px;

  gap: 22px;

  align-items: start;
}

.review-card,
.price-card {
  border: 1px solid var(--border);

  border-radius: 17px;

  background: #fff;
}

.review-card {
  padding: 24px;
}

.review-header {
  display: flex;
  align-items: center;

  gap: 13px;

  padding-bottom: 20px;

  border-bottom: 1px solid #edf0f3;
}

.review-icon {
  width: 42px;
  height: 42px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 11px;

  background: var(--green-light);

  color: var(--green);

  font-weight: 900;
}

.review-header span {
  color: #8994a1;

  font-size: 8px;
  font-weight: 800;

  letter-spacing: 0.12em;
}

.review-header h2 {
  margin-top: 5px;

  color: var(--navy);

  font-size: 16px;
}

.review-details {
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  gap: 0 22px;
}

.review-item {
  display: flex;
  flex-direction: column;

  gap: 5px;

  padding: 14px 0;

  border-bottom: 1px solid #edf0f3;
}

.review-item span {
  color: #8994a1;

  font-size: 9px;
}

.review-item strong {
  color: var(--navy);

  font-size: 10px;
  line-height: 1.5;
}

.price-card {
  padding: 25px;

  background:
    linear-gradient(
      145deg,
      var(--navy-dark),
      var(--navy)
    );

  border-color: var(--navy);
  color: #fff;
}

.price-card > span {
  color: rgba(255,255,255,0.60);

  font-size: 8px;
  font-weight: 800;

  letter-spacing: 0.13em;
}

.price {
  margin-top: 13px;

  color: #fff;

  font-size: 34px;
  font-weight: 800;

  letter-spacing: -0.04em;
}

.price-card small {
  color: rgba(255,255,255,0.55);

  font-size: 8px;
}

.price-divider {
  height: 1px;

  margin: 23px 0 15px;

  background: rgba(255,255,255,0.13);
}

.price-line {
  display: flex;
  justify-content: space-between;

  gap: 15px;

  margin-top: 11px;

  color: rgba(255,255,255,0.62);

  font-size: 9px;
}

.price-line strong {
  color: #fff;
}

.price-line.total {
  margin-top: 18px;
  padding-top: 15px;

  border-top: 1px solid rgba(255,255,255,0.13);

  color: rgba(255,255,255,0.80);

  font-size: 11px;
}

.price-line.total strong {
  font-size: 13px;
}


/* ======================================================
   PAYMENT
====================================================== */

.payment-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 285px;

  gap: 22px;

  align-items: start;
}

.payment-card {
  border: 1px solid var(--border);

  border-radius: 17px;

  padding: 25px;

  background: #fff;
}

.payment-security {
  display: flex;
  align-items: center;

  gap: 12px;

  padding-bottom: 20px;

  border-bottom: 1px solid #edf0f3;
}

.lock-icon {
  width: 40px;
  height: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 11px;

  background: var(--green-light);

  font-size: 15px;
}

.payment-security strong {
  display: block;

  color: var(--navy);

  font-size: 11px;
}

.payment-security span {
  display: block;

  margin-top: 4px;

  color: #8a95a1;

  font-size: 9px;
}

.demo-payment {
  margin-top: 24px;
}

.demo-label {
  color: #8994a1;

  font-size: 8px;
  font-weight: 800;

  letter-spacing: 0.12em;
}

.fake-card {
  position: relative;

  min-height: 185px;

  margin-top: 10px;

  padding: 22px;

  border-radius: 17px;

  overflow: hidden;

  background:
    linear-gradient(
      135deg,
      #132f4e 0%,
      #0b2340 65%,
      #1b456d 100%
    );

  box-shadow: 0 16px 30px rgba(16, 47, 80, 0.18);
}

.fake-card::after {
  content: "";

  position: absolute;

  width: 170px;
  height: 170px;

  right: -70px;
  bottom: -100px;

  border: 1px solid rgba(255,255,255,0.10);

  border-radius: 50%;
}

.fake-card-top,
.fake-card-bottom {
  position: relative;
  z-index: 2;

  display: flex;
  justify-content: space-between;

  color: rgba(255,255,255,0.72);

  font-size: 8px;
  font-weight: 800;

  letter-spacing: 0.12em;
}

.fake-card-number {
  position: relative;
  z-index: 2;

  margin-top: 37px;

  color: #fff;

  font-size: 18px;
  font-weight: 600;

  letter-spacing: 0.15em;
}

.fake-card-bottom {
  margin-top: 27px;
}

.demo-note {
  margin-top: 12px;

  padding: 11px 13px;

  border-radius: 9px;

  background: #f8f9fa;

  color: #8a95a1;

  font-size: 9px;
  line-height: 1.6;
}

.payment-button {
  margin-top: 20px;
}

.final-summary {
  padding: 24px;

  border-radius: 17px;

  background:
    linear-gradient(
      145deg,
      var(--navy-dark),
      var(--navy)
    );

  color: #fff;
}

.final-summary .summary-title {
  color: rgba(255,255,255,0.55);
}

.final-summary h3 {
  margin-top: 15px;

  color: #fff;

  font-size: 15px;
}

.final-summary p {
  margin-top: 8px;

  color: rgba(255,255,255,0.62);

  font-size: 9px;
  line-height: 1.5;
}

.final-total {
  display: flex;
  align-items: center;
  justify-content: space-between;

  margin-top: 25px;
  padding-top: 17px;

  border-top: 1px solid rgba(255,255,255,0.14);
}

.final-total span {
  color: rgba(255,255,255,0.65);

  font-size: 10px;
}

.final-total strong {
  color: #fff;

  font-size: 21px;
}


/* ======================================================
   SUCCESS
====================================================== */

.success-step {
  min-height: 570px;

  text-align: center;

  padding-top: 70px;
  padding-bottom: 70px;
}

.success-icon {
  width: 64px;
  height: 64px;

  margin: 0 auto 22px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  color: #fff;

  background: var(--green);

  font-size: 25px;
  font-weight: 900;

  box-shadow:
    0 12px 35px rgba(24, 134, 91, 0.20);
}

.success-step h1 {
  color: var(--navy);

  font-size: clamp(30px, 5vw, 46px);

  letter-spacing: -0.04em;
}

.success-step > p {
  max-width: 520px;

  margin: 15px auto 0;

  color: var(--muted);

  font-size: 12px;
  line-height: 1.8;
}

.confirmation-card {
  width: min(750px, 100%);

  margin: 32px auto 25px;

  display: grid;
  grid-template-columns: repeat(4, 1fr);

  border: 1px solid var(--border);

  border-radius: 15px;

  overflow: hidden;

  text-align: left;
}

.confirmation-card > div {
  min-width: 0;

  padding: 18px;

  border-right: 1px solid var(--border);
}

.confirmation-card > div:last-child {
  border-right: 0;
}

.confirmation-card span {
  display: block;

  color: #8994a1;

  font-size: 8px;
  font-weight: 800;

  letter-spacing: 0.12em;
}

.confirmation-card strong {
  display: block;

  margin-top: 7px;

  color: var(--navy);

  font-size: 10px;

  line-height: 1.5;
}

.secondary-button {
  min-height: 46px;

  padding: 0 20px;

  border: 1px solid #dce3ea;

  border-radius: 10px;

  color: var(--navy);

  background: #fff;

  font-size: 10px;
  font-weight: 800;

  cursor: pointer;

  transition: all 0.2s ease;
}

.secondary-button:hover {
  border-color: var(--navy);
  background: #f7f9fb;
}


/* ======================================================
   FOOTER
====================================================== */

.booking-footer {
  width: min(1100px, calc(100% - 40px));

  margin: 0 auto 35px;

  display: flex;
  justify-content: space-between;
  gap: 20px;

  color: #8b96a3;

  font-size: 9px;
}


/* ======================================================
   RESPONSIVE
====================================================== */

@media (max-width: 850px) {

  .booking-header {
    width: min(100% - 28px, 1100px);
  }

  .booking-container {
    width: calc(100% - 28px);
  }

  .booking-step {
    padding: 38px 28px 42px;
  }

  .progress-wrapper {
    width: calc(100% - 30px);
  }

  .progress-step span {
    display: none;
  }

  .progress-step {
    flex: 0 0 auto;
  }

  .progress-line {
    min-width: 20px;
  }

  .consultation-grid {
    grid-template-columns: 1fr;
  }

  .booking-selection {
    grid-template-columns: 1fr;
  }

  .calendar-panel {
    border-right: 0;
    border-bottom: 1px solid var(--border);
  }

  .details-layout,
  .review-layout,
  .payment-layout {
    grid-template-columns: 1fr;
  }

  .booking-summary {
    position: static;
  }

  .price-card,
  .final-summary {
    width: 100%;
  }

  .confirmation-card {
    grid-template-columns: repeat(2, 1fr);
  }

  .confirmation-card > div:nth-child(2) {
    border-right: 0;
  }

  .confirmation-card > div:nth-child(-n+2) {
    border-bottom: 1px solid var(--border);
  }

  .confirmation-card > div:nth-child(3) {
    border-right: 1px solid var(--border);
  }

  .timezone-card {
    align-items: flex-start;
    flex-direction: column;
  }

  .timezone-select-wrapper {
    width: 100%;
  }

  .booking-footer {
    flex-direction: column;
  }
}


@media (max-width: 620px) {

  .booking-header {
    margin-top: 18px;
  }

  .booking-brand img {
    width: 44px;
    height: 44px;
  }

  .booking-brand-text span {
    font-size: 12px;
  }

  .booking-brand-text small {
    font-size: 6px;
  }

  .secure-badge {
    padding: 7px 10px;
    font-size: 9px;
  }

  .booking-container {
    border-radius: 18px;
  }

  .booking-step {
    padding: 30px 19px 34px;
  }

  .intro h1,
  .step-heading h1 {
    font-size: 29px;
  }

  .intro > p {
    font-size: 12px;
  }

  .intro h2 {
    font-size: 18px;
  }

  .consultation-card {
    min-height: auto;
    padding: 21px;
  }

  .consultant-strip {
    grid-template-columns: auto 1fr;
  }

  .fee-box {
    grid-column: 1 / -1;

    padding-top: 13px;

    border-top: 1px solid var(--border);

    text-align: left;
  }

  .step-heading {
    gap: 10px;
  }

  .step-heading-content {
    min-width: 0;
  }

  .appointment-info {
    padding: 15px;
  }

  .appointment-title {
    align-items: flex-start;
  }

  .appointment-credentials {
    flex-direction: column;
    gap: 4px;
  }

  .info-separator {
    display: none;
  }

  .calendar-panel,
  .slots-panel {
    padding: 17px;
  }

  .calendar-days {
    gap: 3px;
  }

  .calendar-day {
    font-size: 10px;
    border-radius: 7px;
  }

  .calendar-header {
    grid-template-columns: 34px 1fr 34px;
  }

  .weekdays span {
    font-size: 7px;
  }

  .time-slots {
    grid-template-columns: repeat(2, 1fr);
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .review-details {
    grid-template-columns: 1fr;
  }

  .review-item {
    padding: 12px 0;
  }

  .confirmation-card {
    grid-template-columns: 1fr;
  }

  .confirmation-card > div {
    border-right: 0 !important;
    border-bottom: 1px solid var(--border);
  }

  .confirmation-card > div:last-child {
    border-bottom: 0;
  }

  .success-step {
    padding-top: 50px;
  }

  .success-step h1 {
    font-size: 32px;
  }

  .booking-footer {
    width: calc(100% - 28px);

    font-size: 8px;

    text-align: center;
  }
}

/* Payment error / info message (Westpac return) */
.payment-message {
  margin: 0 0 16px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #fff4f2;
  border: 1px solid #f5c2b8;
  color: #8a2a1a;
  font-size: 0.95rem;
  line-height: 1.45;
}

/* Coupon code box (review step) */
.coupon-box {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
}
.coupon-box label {
  display: block;
  font-size: 0.8rem;
  margin-bottom: 8px;
  opacity: 0.85;
}
.coupon-row {
  display: flex;
  gap: 8px;
}
.coupon-row input {
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.08);
  color: inherit;
  font: inherit;
  text-transform: uppercase;
}
.coupon-row input:disabled {
  opacity: 0.8;
}
.coupon-button {
  padding: 10px 14px;
  border-radius: 8px;
  border: 0;
  background: #c9a227;
  color: #10213a;
  font-weight: 600;
  cursor: pointer;
}
.coupon-button:disabled {
  opacity: 0.6;
  cursor: default;
}
.coupon-message {
  margin: 8px 0 0;
  font-size: 0.85rem;
  color: #ffb4a8;
}
.coupon-message.ok {
  color: #9be3b0;
}
.price-line[hidden],
.coupon-message[hidden],
.payment-message[hidden] {
  display: none;
}
