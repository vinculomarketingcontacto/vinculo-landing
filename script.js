// Manejo del flujo de pasos
document.addEventListener('DOMContentLoaded', function () {
  const startBtn = document.getElementById('startBtn');
  const flowCard = document.getElementById('flowCard');
  const steps = [...document.querySelectorAll('.step')];
  const forms = [...document.querySelectorAll('.stepForm')];
  const flowForm = document.getElementById('flowForm');
  const finalForm = document.getElementById('finalForm');
  const thanks = document.getElementById('thanks');
  let selectedPlan = '';

  function showStep(n){
    steps.forEach(s => s.classList.toggle('active', Number(s.dataset.step) === n));
    forms.forEach(f => f.classList.toggle('hidden', Number(f.dataset.step) !== n));
    // scroll into view
    flowCard.scrollIntoView({behavior:'smooth', block:'center'});
  }

  startBtn.addEventListener('click', () => showStep(1));

  document.querySelectorAll('[data-next]').forEach(btn => {
    btn.addEventListener('click', () => showStep(Number(btn.dataset.next)));
  });

  document.querySelectorAll('[data-prev]').forEach(btn => {
    btn.addEventListener('click', () => showStep(Number(btn.dataset.prev)));
  });

  // Plan selection
  document.querySelectorAll('.selectPlan').forEach(btn => {
    btn.addEventListener('click', (e) => {
      selectedPlan = e.target.dataset.plan || e.target.getAttribute('data-plan');
      // fill readonly input in final step
      const input = finalForm.querySelector('input[name="selectedPlan"]');
      if (input) input.value = selectedPlan;
      showStep(3);
    });
  });

  // basic validation for step1 (simple)
  document.querySelector('.btn.ghost[data-next="2"]').addEventListener('click', () => {
    const name = flowForm.querySelector('input[name="businessName"]').value.trim();
    const type = flowForm.querySelector('select[name="businessType"]').value;
    const age = flowForm.querySelector('select[name="businessAge"]').value;
    if (!name || !type || !age) {
      alert('Por favor completa todos los campos para continuar.');
      return;
    }
    showStep(2);
  });

  // final submit (simulated)
  finalForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    const formData = new FormData(finalForm);
    const data = Object.fromEntries(formData.entries());
    // Basic required check
    if (!data.fullName || !data.phone || !data.email) {
      alert('Por favor completa los datos de contacto.');
      return;
    }

    // Aquí podrías enviar los datos a un backend, Google Sheets o un webhook.
    // Ejemplo (comentado):
    /*
    fetch('https://your-webhook-or-api', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(data)
    }).then(...)
    */

    // Simulamos envío y mostramos mensaje de gracias
    console.log('Lead enviado', data);
    finalForm.classList.add('hidden');
    thanks.classList.remove('hidden');
    showStep(0); // desactiva indicadores
  });

  // hide step indicators when showing thank you
  function showStep(n){
    steps.forEach(s => s.classList.toggle('active', Number(s.dataset.step) === n));
    forms.forEach(f => f.classList.toggle('hidden', Number(f.dataset.step) !== n));
    // special: if n is 0, hide all forms
    if (n === 0) {
      forms.forEach(f => f.classList.add('hidden'));
    }
  }

  // Initialize: show nothing until user clicks start
  forms.forEach(f => f.classList.add('hidden'));
});
