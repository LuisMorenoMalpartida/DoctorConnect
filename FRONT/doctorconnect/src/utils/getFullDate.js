import { getFormattedDate } from "./getFormattedDate"
import { getMonthAndYear } from './getMonthAndYear'

export const getFullDate = (date) => {
    const completedDate = getFormattedDate(date);
    const monthAndYear = getMonthAndYear(date);

    return { completedDate, monthAndYear };
}