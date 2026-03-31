import React, { useEffect, useState } from "react";
import { createTimesheets, getCompanyNames, getUserName } from "../apis/TimesheetEntry.js";
import './timesheet.css'
// import { toast } from "react-toastify";
import Loader from "./loader.jsx";
import { toast,ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const TimesheetEntry = () => {

    const navigate = useNavigate()
    const [userName, setUserName] = useState("");
    const [date, setDate] = useState("");
    const [hoursWorked, setHoursWorked] = useState("");
    const [comapnyName, setCompanyName] = useState("");
    const [punchInTime, setPunchInTime] = useState("");
    const [punchOutTime, setPunchOutTime] = useState("");
//   const [timesheetEntries, setTimesheetEntries] = useState([]);
  const [error, setError] = useState(null);
const [success, setSuccess] = useState(null);
const [names, setNames] = useState([]);
const [companies, setCompanies] = useState([]);
const [loader2, setLoader2] = useState(false)



const [timesheetEntries, setTimesheetEntries] = useState([
  {
    userName: "",
    companyName: "",
    date: "",
    punchInTime: "",
    punchOutTime: "",
    hoursWorked: 0,
  },
]);

const dateMax = new Date().toISOString().split("T")[0];

const deleteRow = (index) => {
  setTimesheetEntries((prev) => prev.filter((_, i) => i !== index));
};

 const [formData, setFormData] = useState({
  userName: "",
  date: "",
  hoursWorked: "",
  companyName: "",
  punchInTime: "",
  punchOutTime: "",
});

useEffect(()=>{
    handleUserNames()
    handleCompanyNames()
},[])

const handleUserNames = async ()=>{
    try {
        const userNames = await getUserName()
      

        setNames(userNames)
        
    } catch (error) {
        console.log(error);
        
    }
}

const handleCompanyNames = async ()=>{
    try {
        const companyNames = await getCompanyNames()
        setCompanies(companyNames)
    } catch (error) {
        console.log(error);
        
    }
}

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const addEntry = () => {
  setTimesheetEntries((prev) => [
    ...prev,
    {
      userName: "",
      companyName: "",
      date: "",
      punchInTime: "",
      punchOutTime: "",
      hoursWorked: 0,
    },
  ]);
};

    const handleSubmit = async (e) => {
        
  e.preventDefault();

   const hasValidData = timesheetEntries.some(
  (entry) =>
    entry.userName ||
    entry.companyName ||
    entry.date ||
    entry.punchInTime ||
    entry.punchOutTime
);

if (!hasValidData) {
   
   
    
  toast.error("No entries to be saved");

  return;
}
 try {
     setLoader2(true)
    const data = await createTimesheets(timesheetEntries);
  
    setTimesheetEntries([]);
   setLoader2(false)
    toast.success("Timesheet saved successfully");
    setError(null);

  } catch (err) {
    console.error(err);
   setLoader2(false)
    // setError("Failed to save timesheet");
    // setSuccess(null);
  }
};

 const handleRowChange = (index, field, value) => {
  const updated = timesheetEntries.map((row, i) => {
    if (i !== index) return row;

    const updatedRow = {
      ...row,
      [field]: value,
    };

    // calculate hours
    if (updatedRow.punchInTime && updatedRow.punchOutTime) {
      const inTime = new Date(`1970-01-01T${updatedRow.punchInTime}:00`);
      const outTime = new Date(`1970-01-01T${updatedRow.punchOutTime}:00`);

      let diff = (outTime - inTime) / (1000 * 60 * 60);
      if (diff < 0) diff = 0;

      updatedRow.hoursWorked = Number(diff.toFixed(2));
    }

    return updatedRow;
  });

  setTimesheetEntries(updated);
};


const handleViewTimesheet=()=>{
    navigate('/view')
}




   return (
  <div className="timesheet-container">
      <Loader loading={loader2} />
  <h2>Timesheet Entry</h2>
 <button onClick={handleViewTimesheet}>
    TimeSheet view
 </button>
  <table className="timesheet-table">
    <thead>
      <tr>
        <th>Name</th>
        <th>Company</th>
        <th>Date</th>
        <th>Punch In</th>
        <th>Punch Out</th>
        <th>Total Hours</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      {timesheetEntries.map((entry, index) => (
        <tr key={index}>
          {/* Name Dropdown */}
          <td>
            <select
              value={entry.userName}
              onChange={(e) =>
                handleRowChange(index, "userName", e.target.value)
              }
            >
              <option value="">Select</option>
              {names.map((n, i) => (
                <option key={i} value={n.user_name_id}>
                  
                  {n.user_name}
                </option>
              ))}
            </select>
          </td>

          {/* Company Dropdown */}
          <td>
            <select
              value={entry.companyName}
              onChange={(e) =>
                handleRowChange(index, "companyName", e.target.value)
              }
            >
              <option value="">Select</option>
              {companies.map((c, i) => (
                <option key={i} value={c.company_id}>
                  {c.company_name}
                </option>
              ))}
            </select>
          </td>

          {/* Date */}
          <td>
            <input
              type="date"
              value={entry.date}
              onChange={(e) =>
                handleRowChange(index, "date", e.target.value)
              }
            />
          </td>

          {/* Punch In */}
          <td>
            <input
              type="time"
              value={entry.punchInTime}
              onChange={(e) =>
                handleRowChange(index, "punchInTime", e.target.value)
              }
            />
          </td>

          {/* Punch Out */}
          <td>
            <input
              type="time"
              value={entry.punchOutTime}
              onChange={(e) =>
                handleRowChange(index, "punchOutTime", e.target.value)
              }
            />
          </td>

          {/* Total Hours */}
          <td>
            <input type="number" value={entry.hoursWorked}  />
          </td>

          {/* Delete */}
          <td>
            <button onClick={() => deleteRow(index)}>Delete</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>

  <div className="actions">
    <button onClick={addEntry}>Add Row</button>
    <button onClick={handleSubmit}>Submit</button>
  </div>

  {error && <p className="error">{error}</p>}
  {success && <p className="success">{success}</p>}
</div>
);
};

export default TimesheetEntry;

