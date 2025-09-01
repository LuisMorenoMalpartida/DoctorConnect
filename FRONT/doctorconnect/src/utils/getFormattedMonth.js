export const getFormattedMonth = (date) => {
    const [year, month] = date.split('-');
    return `${month}/${year}`;
}