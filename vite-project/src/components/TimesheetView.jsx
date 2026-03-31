import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "../components/loader";
import { updateTimesheets, viewTimesheets } from "../apis/TimesheetEntry";
import './timesheetView.css';
import { useNavigate } from "react-router-dom";

const TimesheetView = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [createObj, setCreateObj] = useState({
    itemId: "",
    user_name: "",
    company: "",
    punch_in: "",
    punch_out: "",
    date: "",
    isActive: false,
  });

  const navigate= useNavigate()

  const fetchTimesheets = async () => {
    try {
      setLoading(true);
      const res = await viewTimesheets();
      setData(res);
    } catch (err) {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimesheets();
  }, []);

  if (loading) return <Loader />;

  const handleEditClick = (timesheetId) => {
    const clickedItem = data.find(item => item.timesheet_hours_id === timesheetId);

    if (!clickedItem) {
      toast.error("Timesheet entry not found");
      return;
    }

    setCreateObj({
      itemId: clickedItem.timesheet_hours_id,
      user_name: clickedItem.user_name,
      company: clickedItem.company_name,
      punch_in: clickedItem.punch_in,
      punch_out: clickedItem.punch_out,
      date: clickedItem.date,
      total_work_hours:clickedItem.total_work_hours,
      isActive: clickedItem.isActive,
    });

    setEditModalOpen(true);
  };

 const handleChange = (e) => {
  const { name, value } = e.target;

  if (["date", "punch_in", "punch_out"].includes(name)) {
    setCreateObj(prev => {
      const updated = { ...prev, [name]: value };

      const { punch_in, punch_out } = updated;

      if (punch_in && punch_out) {
        const inParts = punch_in.split(":").map(Number);
        const outParts = punch_out.split(":").map(Number);

        // Only calculate if both parts are valid
        if (inParts.length === 2 && outParts.length === 2) {
          const inTotal = inParts[0] * 60 + inParts[1];
          const outTotal = outParts[0] * 60 + outParts[1];

          let totalMinutes = outTotal - inTotal;
          if (totalMinutes < 0) totalMinutes = 0;

          updated.total_work_hours = (totalMinutes / 60).toFixed(2);
        } else {
          updated.total_work_hours = "";
        }
      } else {
        updated.total_work_hours = "";
      }

      return updated;
    });
  }
};

  const handleSave = async () => {
   try {
    const updateTimesheet= await updateTimesheets(createObj.itemId, {
  date: createObj.date,
  punch_in: createObj.punch_in,
  punch_out: createObj.punch_out,
  total_work_hours: createObj.total_work_hours,
 
});



     toast.success("Timesheet updated successfully!");
    setEditModalOpen(false);
     fetchTimesheets();
   } catch (error) {
    toast.error("Error editing the timesheet")
   }

   
  };

  const handleEntry =()=>{
    navigate('/')
  }

  const handleClose = () => setEditModalOpen(false);

  return (
    <div className="timesheet-container">
      <h2 className="timesheet-title">Timesheet View</h2>
<button onClick={handleEntry}>
    TimeSheet Entry
 </button>
      <table className="timesheet-table">
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>Date</th>
            <th>Hours</th>
            <th>Company</th>
            <th>Punch In</th>
            <th>Punch Out</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((item, index) => (
              <tr key={item.timesheet_hours_id} className={index % 2 === 0 ? "even-row" : "odd-row"}>
                <td>{item.user_name}</td>
                <td>{new Date(item.date).toLocaleDateString()}</td>
                <td>{item.total_work_hours}</td>
                <td>{item.company_name}</td>
                <td>{item.punch_in}</td>
                <td>{item.punch_out}</td>
                <td>
                  <button
                    onClick={() => handleEditClick(item.timesheet_hours_id)}
                    className="edit-btn"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr className="no-data">
              <td colSpan="7">No data available</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Edit Modal */}
      {editModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Edit Timesheet</h3>
            <div className="modal-body">
              <label>
                Employee Name:
                <input
                  type="text"
                  name="user_name"
                  value={createObj.user_name}
                //   onChange={handleChange}
                />
              </label>
              <label>
                Company:
                <input
                  type="text"
                  name="company"
                  value={createObj.company}
                //   onChange={handleChange}
                />
              </label>
              <label>
                Date:
                <input
                  type="date"
                  name="date"
                  value={createObj.date.split("T")[0]} // remove time if exists
                  onChange={handleChange}
                />
              </label>
              <label>
  Punch In:
  <input
    type="time"
    name="punch_in"
    value={createObj.punch_in}
    onChange={handleChange}  // updates state
    onBlur={handleChange}    // ensures calculation on dropdown close
  />
</label>
             <label>
  Punch Out:
  <input
    type="time"
    name="punch_out"
    value={createObj.punch_out}
    onChange={handleChange}
    onBlur={handleChange}
  />
</label>
             {/* <label className="modal-label">
  Total Hours:
  <input
    type="text"               
    name="total_work_hours"
    value={createObj.total_work_hours || ""}
    readOnly                  
    className="modal-input read-only"
  />
</label> */}
            </div>
            <div className="modal-actions">
              <button className="save-btn" onClick={handleSave}>Save</button>
              <button className="cancel-btn" onClick={handleClose}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimesheetView;