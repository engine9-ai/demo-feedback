// The plot application form. It has a planted Function problem: it looks for a confirmation box that is not on the
// page, so pressing "Send my application" throws an error and nothing happens. Report it with the button.
document.getElementById('plot-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const confirmation = document.getElementById('plot-confirmation');
  confirmation.textContent = `Thanks, ${form.elements.name.value}! We'll email you about your ${form.elements.size.value.toLowerCase()}.`;
  confirmation.hidden = false;
  form.reset();
});
