export const formatDate = (date: string | number): string => {
  return new Intl.DateTimeFormat("es-CO", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(typeof date === "number" ? new Date(date) : new Date(date));
};
