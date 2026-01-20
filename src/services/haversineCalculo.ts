import { geocodeEndereco } from "./geocode.js";
import { buscarEnderecoPorCep } from "./viacep.js";

export async function haversineDistance(cep:string, number:"string"): Promise<number> {
  const latitudeRestaurante = -23.6939303;
  const longitudeRestaurante = -46.7817723;
  const endereco = await buscarEnderecoPorCep(cep, number);
  const resultado = await geocodeEndereco(endereco);
  const latitudeCliente = resultado!.latitude;
  const longitudeCliente = resultado!.longitude;

  const raioTerraKm = 6371;
  const grauParaRadiano = (grau: number) => (grau * Math.PI) / 180;

  const diferencaLatitudeRad = grauParaRadiano(
    latitudeCliente - latitudeRestaurante,
  );

  const diferencaLongitudeRad = grauParaRadiano(
    longitudeCliente - longitudeRestaurante,
  );

  const termoHaversine =
    Math.sin(diferencaLatitudeRad / 2) ** 2 +
    Math.cos(grauParaRadiano(latitudeRestaurante)) *
      Math.cos(grauParaRadiano(latitudeCliente)) *
      Math.sin(diferencaLongitudeRad / 2) ** 2;

  const anguloCentral =
    2 * Math.atan2(Math.sqrt(termoHaversine), Math.sqrt(1 - termoHaversine));

  const distanciaLinhaRetaKm = raioTerraKm * anguloCentral;
  const fatorUrbano = 1.2;

  return Number((distanciaLinhaRetaKm * fatorUrbano).toFixed(2));
}
