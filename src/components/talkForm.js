import { EMAIL } from '../data/site.js';
import { $, $$ } from '../utils.js';
import { openDlg } from './dialogs.js';

/* ---------- talk form: opens the visitor's own email app ---------- */
const form = $('#talkForm'); let step = 1;
const setStep = (n) => {
  step = n; $$('fieldset', form).forEach((f) => { f.hidden = +f.dataset.step !== n; });
  $('#talkN').textContent = `${n} of 3`; $('#talkBar').style.width = `${(n / 3) * 100}%`;
  $('#talkBack').hidden = n === 1; $('#talkNext').firstChild.textContent = n === 3 ? 'Open email ' : 'Next '; $('#talkErr').textContent = '';
};
$$('[data-talk]').forEach((b) => (b.onclick = () => { setStep(1); openDlg($('#talkModal')); }));
form.addEventListener('change', () => { $('#talkErr').textContent = ''; });
$('#talkBack').onclick = () => setStep(step - 1);
form.onsubmit = (e) => {
  e.preventDefault(); const f = new FormData(form), err = $('#talkErr');
  if (step === 1 && !f.get('what')) return (err.textContent = 'Pick one to continue.');
  if (step === 2 && !f.get('when')) return (err.textContent = 'Pick a start time to continue.');
  if (step < 3) { setStep(step + 1); $('fieldset:not([hidden]) input', form).focus(); return; }
  const name = f.get('name').trim(); if (!name) { err.textContent = 'Add your name so I know who is writing.'; form.name.focus(); return; }
  const body = `Hi Darshan,\n\n${f.get('msg').trim()}\n\nAbout: ${f.get('what')}\nStart: ${f.get('when')}\n\n${name}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${f.get('what')} (${name})`)}&body=${encodeURIComponent(body)}`;
};
