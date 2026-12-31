// Click a gallery image to view it full screen. Esc or click to close.
(function () {
  var links = document.querySelectorAll('[data-lightbox]');
  if (!links.length || !window.HTMLDialogElement) return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  var close = document.createElement('button');
  close.type = 'button';
  close.textContent = 'Close';
  var img = document.createElement('img');
  dialog.appendChild(close);
  dialog.appendChild(img);
  document.body.appendChild(dialog);

  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      img.src = link.href;
      img.alt = link.querySelector('img').alt;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', function () { dialog.close(); });
})();
