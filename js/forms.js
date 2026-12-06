/**
 * SMIU Events Portal - Client-Side Form Validation & Interactive Modals
 * Handles:
 * 1. Full registration form (register.html)
 * 2. Event Details modal registration form (event-details.html)
 * 3. Join Society modal form & announcement alerts (societies.html)
 * 4. Contact form (contact.html)
 */

document.addEventListener("DOMContentLoaded", () => {
  initFullRegistrationForm();
  initEventModalRegistrationForm();
  initSocietiesJoinModal();
  initContactForm();
});

/**
 * Validates standard email format and 10-15 digit phone numbers.
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function isValidPhone(phone) {
  const digits = phone.replace(/[\s\-()+]/g, "");
  return /^\d{10,15}$/.test(digits);
}

/**
 * Displays a styled feedback alert in a target container.
 */
function showAlertMessage(container, type, title, message) {
  if (!container) return;
  const icon = type === "success" ? "bi-check-circle-fill" : "bi-exclamation-triangle-fill";
  container.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show shadow-sm" role="alert">
      <div class="d-flex align-items-start gap-2">
        <i class="bi ${icon} fs-5 mt-1" aria-hidden="true"></i>
        <div>
          <strong>${title}</strong>
          <div>${message}</div>
        </div>
      </div>
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
}

/**
 * 1. Full Registration Form (register.html)
 */
function initFullRegistrationForm() {
  const form = document.getElementById("fullRegistrationForm");
  if (!form) return;

  const feedbackBox = document.getElementById("registrationFeedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const fullName = document.getElementById("regFullName");
    const rollNumber = document.getElementById("regRollNo");
    const email = document.getElementById("regEmail");
    const phone = document.getElementById("regPhone");
    const department = document.getElementById("regDepartment");
    const eventSelect = document.getElementById("regEvent");
    const termsCheck = document.getElementById("regTerms");
    const yearRadios = form.querySelectorAll('input[name="academicYear"]');
    const yearFeedback = document.getElementById("academicYearFeedback");
    const interestChecks = form.querySelectorAll('input[name="interests"]');
    const interestFeedback = document.getElementById("interestsFeedback");

    // Reset previous state
    [fullName, rollNumber, email, phone, department, eventSelect, termsCheck].forEach((field) => {
      if (field) field.classList.remove("is-invalid", "is-valid");
    });

    const validateTextField = (field, minLen = 2) => {
      if (!field || field.value.trim().length < minLen) {
        field?.classList.add("is-invalid");
        return false;
      }
      field.classList.add("is-valid");
      return true;
    };

    if (!validateTextField(fullName, 3)) isValid = false;
    if (!validateTextField(rollNumber, 4)) isValid = false;

    if (!email || !isValidEmail(email.value)) {
      email?.classList.add("is-invalid");
      isValid = false;
    } else {
      email.classList.add("is-valid");
    }

    if (!phone || !isValidPhone(phone.value)) {
      phone?.classList.add("is-invalid");
      isValid = false;
    } else {
      phone.classList.add("is-valid");
    }

    if (!department || !department.value) {
      department?.classList.add("is-invalid");
      isValid = false;
    } else {
      department.classList.add("is-valid");
    }

    if (!eventSelect || !eventSelect.value) {
      eventSelect?.classList.add("is-invalid");
      isValid = false;
    } else {
      eventSelect.classList.add("is-valid");
    }

    const selectedYear = Array.from(yearRadios).find((r) => r.checked);
    if (!selectedYear) {
      if (yearFeedback) yearFeedback.classList.remove("d-none");
      isValid = false;
    } else {
      if (yearFeedback) yearFeedback.classList.add("d-none");
    }

    const selectedInterests = Array.from(interestChecks)
      .filter((c) => c.checked)
      .map((c) => c.value);
    if (!selectedInterests.length) {
      if (interestFeedback) interestFeedback.classList.remove("d-none");
      isValid = false;
    } else {
      if (interestFeedback) interestFeedback.classList.add("d-none");
    }

    if (!termsCheck || !termsCheck.checked) {
      termsCheck?.classList.add("is-invalid");
      isValid = false;
    } else {
      termsCheck.classList.add("is-valid");
    }

    if (!isValid) {
      showAlertMessage(
        feedbackBox,
        "danger",
        "Please fix the highlighted fields.",
        "Make sure all required personal details, academic year, at least one area of interest, and terms agreement are completed."
      );
      feedbackBox?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    showAlertMessage(
      feedbackBox,
      "success",
      "Registration Submitted Successfully!",
      `Thank you, <strong>${fullName.value.trim()}</strong> (${rollNumber.value.trim()}). Your seat request for <strong>${eventSelect.value}</strong> has been recorded. A confirmation notice will be sent to <em>${email.value.trim()}</em>.`
    );

    form.reset();
    [fullName, rollNumber, email, phone, department, eventSelect, termsCheck].forEach((field) => {
      field?.classList.remove("is-valid", "is-invalid");
    });
    feedbackBox?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

/**
 * 2. Event Details Modal Registration Form (event-details.html)
 */
function initEventModalRegistrationForm() {
  const form = document.getElementById("modalEventRegForm");
  if (!form) return;

  const feedbackBox = document.getElementById("modalEventFeedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const name = document.getElementById("modalStudentName");
    const roll = document.getElementById("modalStudentRoll");
    const email = document.getElementById("modalStudentEmail");
    const dept = document.getElementById("modalStudentDept");
    const eventName = document.getElementById("modalEventName");

    [name, roll, email, dept].forEach((el) => el?.classList.remove("is-invalid", "is-valid"));

    if (!name || name.value.trim().length < 3) {
      name?.classList.add("is-invalid");
      isValid = false;
    } else {
      name.classList.add("is-valid");
    }

    if (!roll || roll.value.trim().length < 4) {
      roll?.classList.add("is-invalid");
      isValid = false;
    } else {
      roll.classList.add("is-valid");
    }

    if (!email || !isValidEmail(email.value)) {
      email?.classList.add("is-invalid");
      isValid = false;
    } else {
      email.classList.add("is-valid");
    }

    if (!dept || !dept.value) {
      dept?.classList.add("is-invalid");
      isValid = false;
    } else {
      dept.classList.add("is-valid");
    }

    if (!isValid) {
      showAlertMessage(
        feedbackBox,
        "danger",
        "Incomplete Details",
        "Please fill in your full name, roll number, valid email address, and department."
      );
      return;
    }

    showAlertMessage(
      feedbackBox,
      "success",
      "Spot Reserved!",
      `${name.value.trim()} (${roll.value.trim()}) is registered for <strong>${eventName ? eventName.value : "this event"}</strong>.`
    );

    const savedEventTitle = eventName ? eventName.value : "";
    form.reset();
    if (eventName) eventName.value = savedEventTitle;
    [name, roll, email, dept].forEach((el) => el?.classList.remove("is-valid", "is-invalid"));
  });
}

/**
 * 3. Join Society Modal & Page Alert (societies.html)
 */
function initSocietiesJoinModal() {
  const joinForm = document.getElementById("joinSocietyForm");
  const modalEl = document.getElementById("joinSocietyModal");
  if (!joinForm || !modalEl) return;

  const selectedSocietySelect = document.getElementById("societySelect");
  const modalFeedback = document.getElementById("societyModalFeedback");
  const pageAlertBox = document.getElementById("societyJoinSuccessAlert");

  // Pre-fill selected society when any "Join Society" button is clicked
  document.querySelectorAll(".join-society-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const societyName = btn.getAttribute("data-society");
      if (selectedSocietySelect && societyName) {
        selectedSocietySelect.value = societyName;
      }
      if (modalFeedback) modalFeedback.innerHTML = "";
    });
  });

  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const studentName = document.getElementById("societyStudentName");
    const studentEmail = document.getElementById("societyStudentEmail");
    const studentRoll = document.getElementById("societyStudentRoll");

    [studentName, studentEmail, studentRoll, selectedSocietySelect].forEach((el) =>
      el?.classList.remove("is-invalid", "is-valid")
    );

    if (!studentName || studentName.value.trim().length < 3) {
      studentName?.classList.add("is-invalid");
      isValid = false;
    } else {
      studentName.classList.add("is-valid");
    }

    if (!studentEmail || !isValidEmail(studentEmail.value)) {
      studentEmail?.classList.add("is-invalid");
      isValid = false;
    } else {
      studentEmail.classList.add("is-valid");
    }

    if (!studentRoll || studentRoll.value.trim().length < 4) {
      studentRoll?.classList.add("is-invalid");
      isValid = false;
    } else {
      studentRoll.classList.add("is-valid");
    }

    if (!selectedSocietySelect || !selectedSocietySelect.value) {
      selectedSocietySelect?.classList.add("is-invalid");
      isValid = false;
    } else {
      selectedSocietySelect.classList.add("is-valid");
    }

    if (!isValid) {
      showAlertMessage(
        modalFeedback,
        "danger",
        "Validation Error",
        "Please provide your valid name, email address, roll number, and select a society."
      );
      return;
    }

    const chosenSociety = selectedSocietySelect.value;
    const applicant = studentName.value.trim();

    showAlertMessage(
      modalFeedback,
      "success",
      "Membership Request Sent!",
      `Welcome, <strong>${applicant}</strong>! Your request to join <strong>${chosenSociety}</strong> has been submitted.`
    );

    if (pageAlertBox) {
      showAlertMessage(
        pageAlertBox,
        "success",
        "Society Application Recorded!",
        `<strong>${applicant}</strong> (${studentRoll.value.trim()}) has applied to join <strong>${chosenSociety}</strong>. Society coordinators will contact you at <em>${studentEmail.value.trim()}</em>.`
      );
    }

    joinForm.reset();
    [studentName, studentEmail, studentRoll, selectedSocietySelect].forEach((el) =>
      el?.classList.remove("is-valid", "is-invalid")
    );
  });
}

/**
 * 4. Contact Form (contact.html)
 */
function initContactForm() {
  const contactForm = document.getElementById("contactOfficeForm");
  if (!contactForm) return;

  const feedbackBox = document.getElementById("contactFormFeedback");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const name = document.getElementById("contactName");
    const email = document.getElementById("contactEmail");
    const subject = document.getElementById("contactSubject");
    const message = document.getElementById("contactMessage");

    [name, email, subject, message].forEach((el) =>
      el?.classList.remove("is-invalid", "is-valid")
    );

    if (!name || name.value.trim().length < 3) {
      name?.classList.add("is-invalid");
      isValid = false;
    } else {
      name.classList.add("is-valid");
    }

    if (!email || !isValidEmail(email.value)) {
      email?.classList.add("is-invalid");
      isValid = false;
    } else {
      email.classList.add("is-valid");
    }

    if (!subject || !subject.value.trim()) {
      subject?.classList.add("is-invalid");
      isValid = false;
    } else {
      subject.classList.add("is-valid");
    }

    if (!message || message.value.trim().length < 10) {
      message?.classList.add("is-invalid");
      isValid = false;
    } else {
      message.classList.add("is-valid");
    }

    if (!isValid) {
      showAlertMessage(
        feedbackBox,
        "danger",
        "Unable to Send Message",
        "Please enter your name, a valid email address, a subject, and a message of at least 10 characters."
      );
      return;
    }

    showAlertMessage(
      feedbackBox,
      "success",
      "Inquiry Sent to Student Affairs Office!",
      `Thank you, <strong>${name.value.trim()}</strong>. Your inquiry regarding "<em>${subject.value.trim()}</em>" has been received. Our team will respond within 1-2 working days.`
    );

    contactForm.reset();
    [name, email, subject, message].forEach((el) =>
      el?.classList.remove("is-valid", "is-invalid")
    );
  });
}
