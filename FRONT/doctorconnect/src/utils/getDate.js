export const getDate = (year, month, start=true) => {
    let newMonth = month;
    let newYear = year;

    if(start){
        newMonth += 4;
        if(newMonth > 12){
            newMonth -= 12;
            newYear += 1; 
        }
    } else {
        newMonth -= 4;
        if(newMonth < 1){
            newMonth += 12;
            newYear -= 1;
        }
    }

    newMonth = newMonth > 9 ? newMonth : `0${newMonth}`

    return `${newYear}-${newMonth}`
}