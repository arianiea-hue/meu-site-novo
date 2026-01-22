function validaFormulario() {
  const nome = document.getElementById("nome");
  const email = document.getElementById("email");
  const telefone = document.getElementById("telefone");

  if (nome && email && telefone && nome.value && email.value && telefone.value) {
    alert("Prontinho! Você receberá as novidades por email.");
  } else {
    alert("Por favor, preencha os campos nome, email e telefone.");
  }
}
