import { useEffect, useState } from "react"
import { getFormattedMonth } from "../utils/getFormattedMonth";

export const useGetDiseases = (startDate, endDate) => {
    const [topDiseases, setTopDiseases] = useState(null);
    const [isLoadingDiseases, setIsLoadingDiseases] = useState(false);
    const [errorDiseases, setErrorDiseases] = useState(null);

    useEffect(() => {
        const getTopDiseases = async (start, end) => {
            setIsLoadingDiseases(true);
            setErrorDiseases(null);

            try {
                const response = await fetch(`http://localhost:4000/api/metrics/get-top-diseases?start=${start}&end=${end}`);
                const data = await response.json();

                setTopDiseases(data);
            } catch(e) {
                setErrorDiseases(true);
                setTopDiseases(null);
            } finally {
                setIsLoadingDiseases(false);
            }
        }

        getTopDiseases(getFormattedMonth(startDate), getFormattedMonth(endDate));
    }, [startDate, endDate]);

    return { topDiseases, isLoadingDiseases, errorDiseases };
}
