// Keeps Hannah's grandmother's age current. Born December 10, 1935.
(function () {
  var born = new Date(1935, 11, 10), now = new Date();
  var age = now.getFullYear() - born.getFullYear();
  if (now.getMonth() < 11 || (now.getMonth() === 11 && now.getDate() < 10)) age--;
  document.querySelectorAll('.gma-age').forEach(function (el) { el.textContent = age; });
})();
