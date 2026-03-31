import './App.css';
import { BrowserRouter } from 'react-router-dom';
import TimesheetRoutes from './routes/TimesheetRoutes';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <div className="app">
      <BrowserRouter>
        <TimesheetRoutes />
      </BrowserRouter>

      {/* Toast should be outside Router (best practice) */}
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
      />
    </div>
  );
};

export default App;