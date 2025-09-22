// script.js
document.getElementById('loginForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Impede o envio do formulário

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // Verifique as credenciais (aqui você pode fazer uma validação real)
  if (username === 'admin' && password === '1234') {
    document.getElementById('message').textContent = 'Logado com sucesso!';
    document.getElementById('message').style.display = 'block';
  } else {
    document.getElementById('message').textContent = 'Credenciais inválidas.';
    document.getElementById('message').style.color = 'red';
    document.getElementById('message').style.display = 'block';
  }
});
