import { useEffect, useState } from "react"

export const useGetPatientsByWeek = (date, doctorId) => {
    const [patientsByWeek, setPatientByWeek] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getPatients = async (date, doctorId) => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch(`http://localhost:4000/api/metrics/doctor/${doctorId}/patients-by-week-all?month=${date}`);
                const data = await response.json();

                setPatientByWeek(data);
            } catch (e) {
                setError(true);
                setPatientByWeek(null);
            } finally {
                setIsLoading(false);
            }
        }

        getPatients(date, doctorId);
    }, [date])

    return { patientsByWeek, isLoading, error };
}