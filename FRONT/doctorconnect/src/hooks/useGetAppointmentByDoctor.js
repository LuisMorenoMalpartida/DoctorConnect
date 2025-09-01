import { useEffect, useState } from "react"

export const useGetAppointmentByDoctor = (date, doctorId) => {
    const [appointments, setAppointments] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getAppointments = async (date, doctorId) => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch(`http://localhost:4000/api/citas/appointments-by-doctor-date?fecha=${date}&medicoId=${doctorId}`);
                const data = await response.json();

                setAppointments(data);
            } catch (e) {
                setError(true);
                setAppointments(null);
            } finally {
                setIsLoading(false);
            }
        }

        getAppointments(date, doctorId);
    }, [date, doctorId])

    return { appointments, isLoading, error };
}