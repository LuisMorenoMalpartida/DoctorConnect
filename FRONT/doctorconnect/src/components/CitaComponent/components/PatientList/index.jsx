import Patient from "./components/Patient";

const patients = [
    {name: 'John Doe', hour: '9:00 AM'},
    {name: 'Jane Smith', hour: '10:30 AM'},
    {name: 'Robert Johnson', hour: '11:00 AM'},
    {name: 'Alice Brown', hour: '12:30 AM'},
]

function PatientList(){
    return (
        <>
            <h3>Próximas citas</h3>
            <section>
                {patients.map(p => (
                    <Patient name={p.name} hour={p.hour} />
                ))}
            </section>
            <button>Ver todo</button>
        </>
    );
}

export default PatientList;