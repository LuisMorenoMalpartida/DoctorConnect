import { useEffect, useState } from "react"

export const useGetAppointment = (doctorId, patient) => {
    const [patients, setPatients] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getAppointments = async (doctorId, patient) => {
            setIsLoading(true);
            setError(null);

            try {
                let response;

                if(patient){
                    response = await fetch(`http://localhost:4000/api/citas/get-appointments?medicoId=${doctorId}&paciente=${patient}`);
                } else {
                    response = await fetch(`http://localhost:4000/api/citas/get-appointments?medicoId=${doctorId}`);
                }

                const data = await response.json();
                setPatients(data);
            } catch (e){
                setError(true);
                setPatients(null);
            } finally {
                setIsLoading(true);
            }
        }

        getAppointments(doctorId, patient);
    }, [patient]);

    return { patients, isLoading, error };
}