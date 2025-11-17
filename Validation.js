document.addEventListener('DOMContentLoaded', function() {
  var telInput = document.getElementById('domicile-tel');
  if (!telInput) return;

  telInput.addEventListener('input', function() {
    let val = this.value.replace(/[^\d+]/g, '');
    // Priorité : si commence par 0, TOUJOURS max 10 caractères
    if (val.startsWith('0')) {
      val = val.slice(0, 10);
    } else if (val.startsWith('+')) {
      val = val.slice(0, 13);
    } else if (val.startsWith('3')) {
      val = val.slice(0, 12);
    } else {
      val = val.slice(0, 15);
    }
    this.value = val;
  });
}); 