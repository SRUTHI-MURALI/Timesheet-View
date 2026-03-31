import React from "react";
import { Routes, Route } from "react-router-dom";
import TimesheetEntry from "../components/TimesheetEntry";
import TimesheetView from "../components/TimesheetView";

const TimesheetRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<TimesheetEntry />} />
            <Route path="/timesheet" element={<TimesheetEntry />} />
            <Route path = "/view" element= {<TimesheetView/>}/>
        </Routes>
    );
}

export default TimesheetRoutes;