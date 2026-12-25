// Show or hide project details
document.querySelectorAll('.details').forEach(button => {
  button.addEventListener('click', () => {
    const more = button.parentElement.querySelector('.more');
    more.hidden = !more.hidden;
    button.textContent = more.hidden ? 'View details' : 'Hide details';
    button.setAttribute('aria-expanded', String(!more.hidden));
  });
});

// Open the visitor's email app with the message filled in
document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.target);
  const subject = encodeURIComponent('Portfolio message from ' + data.get('name'));
  const body = encodeURIComponent(data.get('message') + '\n\nReply to: ' + data.get('email'));
  window.location.href = `mailto:dhanalakshmimallela07@gmail.com?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
