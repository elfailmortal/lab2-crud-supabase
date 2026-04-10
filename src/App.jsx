import { useEffect, useState } from "react";
import "./App.css";
import supabase from './supabase-client';

function App() {
  const [employeeList, setEmployeeList] = useState([]);
  const [newName, setNewName] = useState("");
  const [newApellidoPat, setNewApellidoPat] = useState("");
  const [newApellidoMat, setNewApellidoMat] = useState("");
  const [newCorreo, setNewCorreo] = useState("");
  const [newPuesto, setNewPuesto] = useState("");
  const [newFecha, setNewDate] = useState("");
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const { data, error } = await supabase.from("empleados").select("*");
    if (error) {
      console.log("Error fetching: ", error);
    } else {
      setEmployeeList(data);
    }
  };

  const addEmployee = async () => {
    const newEmployeeData = {
      nombre: newName, 
      apellido_pat: newApellidoPat,
      apellido_mat: newApellidoMat,
      correo: newCorreo,
      puesto: newPuesto,         
      fecha_ingreso: newFecha
    };

    const { data, error } = await supabase
      .from("empleados")
      .insert([newEmployeeData])
      .select(); 
    if (error) {
      console.log("Error adding employee: ", error);
    } else {
      setEmployeeList((prev) => [...prev, ...data]);
      setNewName("");
      setNewApellidoPat("");
      setNewApellidoMat("");
      setNewCorreo("");
      setNewPuesto("");
      setNewDate("");
    }
  };

  const deleteEmployee = async (id) => {
    const { error } = await supabase
      .from("empleados")
      .delete()
      .eq("id", id);

    if (error) {
      console.log("error deleting:", error);
    } else {
      setEmployeeList((prev) => prev.filter((emp) => emp.id !== id));
    }
  };

  return (
    <div className="App">
      <h1>Catálogo de Empleados</h1>
      <div className="form">
        <input placeholder="Nombre" value={newName} onChange={(e) => setNewName(e.target.value)} />
        <input placeholder="Apellido Pat" value={newApellidoPat} onChange={(e) => setNewApellidoPat(e.target.value)} />
        <input placeholder="Apellido Mat" value={newApellidoMat} onChange={(e) => setNewApellidoMat(e.target.value)} />
        <input placeholder="Correo" value={newCorreo} onChange={(e) => setNewCorreo(e.target.value)} />
        <input placeholder="Puesto" value={newPuesto} onChange={(e) => setNewPuesto(e.target.value)} />
        <input type="date" value={newFecha} onChange={(e) => setNewDate(e.target.value)}/>
        <button onClick={addEmployee}>Agregar Empleado</button>
      </div>

      <ul>
        {employeeList.map((emp) => (
          <li key={emp.id}>
            {emp.nombre} {emp.apellido_pat} - {emp.correo} - {emp.puesto} - {emp.fecha_ingreso}
            <button onClick={() => deleteEmployee(emp.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;