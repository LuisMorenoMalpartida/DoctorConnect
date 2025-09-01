import { useState, useEffect, use } from "react";
import { getFormattedMonth } from "../utils/getFormattedMonth";

export const useGetAppointmentsCount = (startDate, endDate) => {
    const [count, setCount] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getCount = async (start, end) => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch(`http://localhost:4000/api/metrics/appointments-by-range?start=${start}&end=${end}`);
                const data = await response.json();

                setCount(data);
            } catch(e) {
                setError(true);
                setCount(null);
            } finally {
                setIsLoading(false);
            }
        }

        getCount(getFormattedMonth(startDate), getFormattedMonth(endDate));
    }, [startDate, endDate])

    return { count: count, isLoading, error };
}