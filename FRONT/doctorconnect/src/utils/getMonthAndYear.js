export const getMonthAndYear = (date) => {
    return date.toLocaleString('es-ES', {
        year: 'numeric',
        month: '2-digit',
    });
}