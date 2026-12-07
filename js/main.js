document.addEventListener('DOMContentLoaded',()=>{
 const search=document.getElementById('eventSearch'), filter=document.getElementById('categoryFilter');
 function applyFilters(){if(!search||!filter)return;const q=search.value.toLowerCase().trim(),c=filter.value;let shown=0;document.querySelectorAll('.event-card').forEach(card=>{const ok=card.dataset.title.includes(q)&&(c==='all'||card.dataset.category===c);card.closest('.col').classList.toggle('d-none',!ok);if(ok)shown++;});document.getElementById('noEvents')?.classList.toggle('d-none',shown!==0);}
 search?.addEventListener('input',applyFilters);filter?.addEventListener('change',applyFilters);
 document.querySelectorAll('.join-btn').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('selectedSociety').value=btn.dataset.society;}));
 document.querySelectorAll('.demo-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.checkValidity()){form.classList.add('was-validated');return;}bootstrap.Modal.getInstance(form.closest('.modal'))?.hide();document.getElementById('societyAlert')?.classList.remove('d-none');}));
 function handleForm(formId,successId){const form=document.getElementById(formId);form?.addEventListener('submit',e=>{e.preventDefault();if(!form.checkValidity()){form.classList.add('was-validated');return;}document.getElementById(successId)?.classList.remove('d-none');form.reset();form.classList.remove('was-validated');});}
 handleForm('registrationForm','registerSuccess');handleForm('contactForm','contactSuccess');
});