import { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
const API = "http://localhost:4000/";
function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ name: "", age: "" });


  //Form edit
  const [editid, setEditId] = useState({ name: "", age: "" });
  const [editform, setEditForm] = useState({ name: "", age: "" });
  //Read user
  async function load() {
    const res = await axios.get(API);//request sent
    setPeople(res.data);//response recieved
  }
  useEffect(() => { load(); }, [])

  //create User
  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.age) return alert("Enter name & age");
    const res = await axios.post(API, {
      name: form.name,
      age: Number(form.age)
    });
    setPeople([...people, res.data]);
    setForm({ name: "", age: "" });
  }
  //edit User
  function startEdit(p) {
    setEditId(p._id);
    setEditForm({ name: p.name, age: Number(p.age) });
  }
  //Cancel Edit
  function cancelEdit() {
    setEditId(null);
  }
  //Save Edit Updates
  async function saveEdit(id) {
    if (!editform.name || !editform.age) return alert("Enter name & age");
    const res = await axios.put(`${API}${id}`, {
      name: editform.name,
      age: Number(editform.age)
    });
    setPeople(people.map(p => (p._id === id? res.data:p)));
    setEditId(null);
  }

  
  async function remove(id) {
    await axios.delete(`${API}${id}`);
    setPeople(people.filter(p=>p._id !==id))
  }   
  

  return (
    <div className="container mt-5">
      {/* Row for add users  */}
      <div className='row justify-content-center'>
        <div className='col-md-6'>
          <h1>BIT Students -Add Students</h1>
          <hr />

          <form onSubmit={addPerson}>
            <input type='text' className='form-control mb-3' placeholder='Enter Name'
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} required />

            <input type='number' className='form-control mb-3' placeholder='Enter Age'
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })} required />

            <button className='btn btn-primary w-100'>Create</button>
          </form>
        </div>
      </div>


      {/* Row for list users */}
      <div className='row-mt-5'>
        <div className='col'>
          <h3 className='mb-3'>Students List</h3>
          {people.length === 0 ? (
            <p>No studentd Found.</p>
          ) : (
            <table className='table table-bordered table-striped'>
              <thead className='table-dark'>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th style={{ width: "200px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {people.map(p => (
                  <tr key={p._id}>
                    {editid === p._id ? (
                      <>
                        <td>
                          <input className='form-control' value={editform.name} onChange={(e) => setEditForm({ ...editform, name: e.target.value })} />
                        </td>
                        <td>
                          <input className='form-control' value={editform.age} onChange={(e) => setEditForm({ ...editform, age: e.target.value })} />

                        </td>
                        <td>
                          <button className='btn btn-success' onClick={() => saveEdit(p._id)}>Save</button>
                          <button className='btn btn-primary' onClick={cancelEdit}>Cancel</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.age}</td>
                        <td>
                          <button className=' btn btn-warning' onClick={() => startEdit(p)}>Edit</button>
                          <button className=' btn btn-danger'onClick={()=> remove(p._id)} >Delete</button>
                        </td>
                        </>

                    )}
                    </tr>


                  
               
                ))}
              </tbody>
            </table>
          )
          }


        </div>
      </div>
    </div>
  );
}

export default App;