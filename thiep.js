const $ = (selector, scope = document) => scope.querySelector(selector);

const openButton = $('#openButton');
const envelope = $('#envelope');
const opening = $('#opening');
const invitation = $('#invitation');

openButton?.addEventListener('click', () => {
  if (opening.classList.contains('is-open')) return;
  opening.classList.add('is-open');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(() => {
    invitation.setAttribute('aria-hidden', 'false');
    invitation.classList.add('is-visible');
    opening.classList.add('is-revealed');
  }, reducedMotion ? 30 : 2050);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const target = new Date('2027-01-06T18:00:00+07:00').getTime();
const pad = (value) => String(value).padStart(2, '0');
let countdownEnded = false;

function updateCountdown() {
  if (countdownEnded) return;
  const remaining = target - Date.now();
  if (remaining <= 0) {
    countdownEnded = true;
    $('#countdown').innerHTML = '<p class="countdown-ended">ĐÊM DẠ YẾN ĐÃ BẮT ĐẦU · HẸN GẶP QUÝ KHÁCH</p>';
    return;
  }
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  $('#days').textContent = pad(days);
  $('#hours').textContent = pad(hours);
  $('#minutes').textContent = pad(minutes);
  $('#seconds').textContent = pad(seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

$('#calendarButton')?.addEventListener('click', () => {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kim Nien//Year End Party 2026//VI',
    'BEGIN:VEVENT',
    'UID:kim-nien-year-end-party-2026',
    `DTSTAMP:${new Date().toISOString().replaceAll('-', '').replaceAll(':', '').replace(/\.\d{3}/, '')}`,
    'DTSTART:20270106T110000Z',
    'SUMMARY:Kim Niên – Hoàng Triều Dạ Yến | Year End Party 2026',
    'LOCATION:Bến Thời Gian',
    'DESCRIPTION:Year End Party 2026. Trang phục: Áo Dài.',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'kim-nien-year-end-party-2026.ics';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});
