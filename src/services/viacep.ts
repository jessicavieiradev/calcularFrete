type ViaCepResponse = {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
};

export async function buscarEnderecoPorCep(
    cep: string,
    numero:string
): Promise<string> {
  const cepLimpo = cep.replace(/\D/g, "");

  if (cepLimpo.length !== 8) {
    throw new Error("CEP inválido. Deve conter 8 dígitos.");
  }
  const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Erro na requisição do ViaCEP: ${response.statusText}`);
  }

  const data = (await response.json()) as ViaCepResponse;

  if (data.erro) {
    throw new Error("CEP não encontrado.");
  }
  return `${data.logradouro}, ${numero}, ${data.localidade}, ${data.uf}`;
}
