document.querySelector('form').addEventListener('submit', function (event) {
  event.preventDefault();
  const link = document.getElementById('pdf-download');
  link.click();
  document.getElementById('download-status').hidden = false;
});
