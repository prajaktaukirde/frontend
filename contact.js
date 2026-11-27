document.querySelector('#enquiry').addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const body = [
    `Name: ${fields.get('name')}`,
    `Email: ${fields.get('email')}`,
    `Phone: ${fields.get('phone') || 'Not provided'}`,
    '',
    fields.get('message')
  ].join('\r\n');

  window.location.href = 'mailto:pratik.dhere@osumare.in'
    + '?subject=' + encodeURIComponent('Real estate marketing enquiry')
    + '&body=' + encodeURIComponent(body);
});
