function buscarCEP() {
  const cep = document.getElementById("cep").value;
  const resultado = document.getElementById("resultado");

  if (cep === "") {
    resultado.innerHTML = "Digite um CEP válido!";
    return;
  }

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(response => response.json())
    .then(dados => {
      if (dados.erro) {
        resultado.innerHTML = "CEP não encontrado!";
      } else {
        resultado.innerHTML = `
          Rua: ${dados.logradouro} <br>
          Bairro: ${dados.bairro} <br>
          Cidade: ${dados.localidade} <br>
          Estado: ${dados.uf}
        `;
      }
    })
    .catch(() => {
      resultado.innerHTML = "Erro ao buscar CEP!";
    });
}