const monthsObject = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

const getMonthByNumber = (date) => {
    const [year, month] = date.split('-');
    return parseInt(month);
}

export const getMonthRange = (startDate, endDate) => {
    const startMonth = getMonthByNumber(startDate);
    const endMonth = getMonthByNumber(endDate);

    let months = []

    if(endMonth > startMonth){
        for(let month=startMonth; month <= endMonth; month++){
            months.push(monthsObject[month-1]);
        }
    } else {
        for(let month=startMonth; month <= 12; month++){
            months.push(monthsObject[month-1]);
        }
        for(let month=0; month < endMonth; month++){
            months.push(monthsObject[month]);
        }
    }

    return months;
}