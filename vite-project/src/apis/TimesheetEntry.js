import { config } from "../config/config";
import axios from "axios"

export const api = axios.create({
  baseURL: config.baseURL,
});


export const getUserName = async () => {
  try {
    const res = await api.get("/api/entry/names");
    return res.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const getCompanyNames = async ()=>{
    try {
        const res = await api.get("/api/entry/companies")
        return res.data
    } catch (error) {
        console.error(err);
    throw err;
    }
}

export const createTimesheets = async (values)=>{
    try {
        const res =  await api.post("/api/entry/create",values)
        return res.data
        
    } catch (error) {
        console.error(err)
        throw err
    }
}

export const viewTimesheets = async ()=>{
     try {
        const res =  await api.get("/api/view/timesheet-entries")
        return res.data
        
    } catch (error) {
        console.error(err)
        throw err
    }
}

export const updateTimesheets = async (id,values)=>{
     try {
        const res =  await api.put(`/api/entry/update/${id}`,values)
        return res.data
        
    } catch (error) {
        console.error(err)
        throw err
    }
}