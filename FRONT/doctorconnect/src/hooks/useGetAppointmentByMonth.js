import { useEffect, useState } from "react"

export const useGetAppointmentByMonth = (doctorId) => {
    const [appointmentsCount, setAppointmentsCount] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getAppointments = async (doctorId) => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch(`http://localhost:4000/api/metrics/citas-mes/${doctorId}`);
                const data = await response.json();
                setAppointmentsCount(data.cantidadCitas);
            } catch (e) {
                setError(true);
                setAppointmentsCount(null);
            } finally {
                setIsLoading(true);
            }
        }

        getAppointments(doctorId);
    }, []);

    return { appointmentsCount, isLoading, error }
}