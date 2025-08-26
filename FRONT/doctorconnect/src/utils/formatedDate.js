export const formatedDate = (date) => {
    const dateArray = date.split('-');
    const year = parseInt(dateArray[0]);
    const month = parseInt(dateArray[1]);

    return { year, month };
}