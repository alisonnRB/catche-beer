const OPEN = 7 * 60;
const CLOSE = 20 * 60 + 30;

// Usa sempre o horário de São Paulo, independente do fuso do servidor.
export function getStoreStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const value = (type) => Number(parts.find((p) => p.type === type).value);
  const minutes = value("hour") * 60 + value("minute");
  return minutes >= OPEN && minutes < CLOSE;
}
