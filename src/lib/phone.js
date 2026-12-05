// Devolve o telefone normalizado ("11 900000000") ou null se for inválido.
export function parsePhone(ddd, number) {
  const area = ddd.replace(/\D/g, "");
  const phone = number.replace(/\D/g, "");
  return area.length === 2 && (phone.length === 8 || phone.length === 9) ? `${area} ${phone}` : null;
}
