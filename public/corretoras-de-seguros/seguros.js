'use strict';
document.getElementById('lead-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Olá! Quero agendar uma demonstração da Korax para corretoras de seguros.',
    'Nome: ' + data.get('nome'),
    'Corretora: ' + data.get('empresa'),
    'Equipe: ' + data.get('equipe'),
    'WhatsApps: ' + data.get('numeros')
  ].join('\n');
  window.location.assign('https://wa.me/5511970349654?text=' + encodeURIComponent(message));
});
