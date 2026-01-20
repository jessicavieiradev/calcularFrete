const resultadoDiv = document.getElementById("resultado");
const botao = document.getElementById("submit");

const calcularDistancia = async (cep, numero) => {
  const url = "http://localhost:3000/api/calcularFrete";
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ cep, numero }),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.mensagem || "Erro ao calcular frete");
    }
    const data = await response.json();
    return Number(data.distanciaKm);
  } catch (error) {
    throw error;
  }
};

const calcularFrete = async () => {
  const cep = document.getElementById("cep").value;
  const numero = document.getElementById("numero").value;

  if (!cep || !numero) {
    resultadoDiv.style.color = "#91403d";
    resultadoDiv.innerText = "Por favor, preencha o CEP e o número.";
    return;
  }

  try {
    resultadoDiv.style.color = "black";
    resultadoDiv.innerText = "Calculando...";

    const distanciaKm = await calcularDistancia(cep, numero);

    if (distanciaKm === undefined || distanciaKm === null) {
      resultadoDiv.innerText = "Localização não encontrada";
      return;
    }

    if (distanciaKm < 3.0) {
      resultadoDiv.innerText = `O valor do frete é R$ 3,00`;
    } else if (distanciaKm >= 3.0 && distanciaKm <= 4.0) {
      resultadoDiv.innerText = `O valor do frete é R$ 5,00`;
    } else if (distanciaKm > 4.0 && distanciaKm <= 5.0) {
      resultadoDiv.innerText = `O valor do frete é R$ 7,00`;
    } else {
      resultadoDiv.innerText = `Não entregamos na sua região.`;
    }
  } catch (error) {
    resultadoDiv.style.color = "red";
    resultadoDiv.innerText = error.message;
  }
};

botao.addEventListener("click", (e) => {
  e.preventDefault();
  calcularFrete();
  console.log("Clicou no botão");
});
