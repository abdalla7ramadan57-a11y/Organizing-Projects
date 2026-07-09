const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();

const stage = document.querySelector('.demo-stage');
setInterval(() => {
  stage.classList.add('active');
  setTimeout(() => stage.classList.remove('active'), 900);
}, 6000);

stage.classList.add('active');
setTimeout(() => stage.classList.remove('active'), 900);


const copyCodeBtn = document.getElementById('copyCodeBtn');
const powershellCode = document.getElementById('powershellCode');

if (copyCodeBtn && powershellCode) {
  copyCodeBtn.addEventListener('click', async () => {
    const code = powershellCode.textContent;
    try {
      await navigator.clipboard.writeText(code);
    } catch (error) {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }

    copyCodeBtn.classList.add('copied');
    copyCodeBtn.setAttribute('aria-label', 'Code copied');

    setTimeout(() => {
      copyCodeBtn.classList.remove('copied');
      copyCodeBtn.setAttribute('aria-label', 'Copy PowerShell code');
    }, 1800);
  });
}
