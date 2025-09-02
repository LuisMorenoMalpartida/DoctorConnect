import { useEffect, useState } from "react"

export const useGetAppointmentToday = (doctorId) => {
    const [appointmentToday, setAppointmentToday] = useState(null);
    const [isLoadingToday, setIsLoadingToday] = useState(false);
    const [errorToday, setErrorToday] = useState(null);

    useEffect(() => {
        const getCount = async (doctorId) => {
            setIsLoadingToday(true);
            setErrorToday(null);

            try {
                const response = await fetch(`http://localhost:4000/api/metrics/get-appointments-today/${doctorId}`);
                const data = await response.json();
                setAppointmentToday(data.cantidadCitas);
            } catch (e) {
                setErrorToday(true);
                setAppointmentToday(null);
            } finally {
                setIsLoadingToday(true);
            }
        }

        getCount(doctorId);
    }, []);

    return { appointmentToday, isLoadingToday, errorToday };
}