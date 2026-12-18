const form = document.querySelector("#lead-form");
const message = document.querySelector("#form-message");
const submitButton = document.querySelector("#lead-submit");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (form && message && submitButton) {
  submitButton.addEventListener("click", () => {
    message.textContent = "";

    const requiredFields = [form.querySelector("#name"), form.querySelector("#email")];
    const invalidField = requiredFields.find((field) => !field.checkValidity());
    if (invalidField) {
      invalidField.reportValidity();
      return;
    }

    if (!form.querySelector("#consent").checked) {
      message.textContent = "Please opt in to receive marketing emails before joining the list.";
      form.querySelector("#consent").focus();
      return;
    }

    message.textContent = "This is a demo form. Your details were not sent or saved. Connect a tested form provider before launch.";
    form.querySelectorAll("input, select").forEach((field) => {
      if (field.type === "checkbox") {
        field.checked = false;
      } else {
        field.value = "";
      }
    });
  });
}
