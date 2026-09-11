export function deadlineStatus(date: string, now = Date.now()) {
  const remaining = new Date(date).getTime() - now;
  if (!Number.isFinite(remaining)) return { showTimeLeft: "Sin fecha", statusStyle: "still" };
  if (remaining <= 0) return { showTimeLeft: "Vencida", statusStyle: "urgent" };
  const hours = Math.ceil(remaining / 3600000);
  const days = Math.ceil(remaining / 86400000);
  return {
    showTimeLeft: remaining < 3600000 ? "Menos de 1 hora" : hours <= 48 ? `${hours} ${hours === 1 ? "hora" : "horas"} restantes` : `${days} días restantes`,
    statusStyle: hours <= 24 ? "urgent" : hours <= 48 ? "warning" : "still",
  };
}
