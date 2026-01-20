type GeocodeResultado = {
  latitude: number;
  longitude: number;
};

export async function geocodeEndereco(endereco:string): Promise<GeocodeResultado | null> {

  const query = encodeURIComponent(endereco);

  const url =
    `https://nominatim.openstreetmap.org/search?` +
    `q=${query}` +
    `&format=json` +
    `&limit=1` +
    `&countrycodes=br`;

  const response = await fetch(url, {
    headers: {
      "User-Agent": "calcularFrete/1.0",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Erro na requisição de geocodificação: ${response.statusText}`,
    );
  }

  const data = await response.json();

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Nenhum resultado de geocodificação encontrado.");
  }

  return {
    latitude: Number(data[0].lat),
    longitude: Number(data[0].lon),
  };
}
