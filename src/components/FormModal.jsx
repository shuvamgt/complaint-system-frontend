import { useEffect, useState,useContext } from "react";
import { postComplain } from "../api/complain";
import { fetchDepartments } from "../api/department.js";
import alertContext from "../context/AlertContext.jsx";
import Button from "./Button.jsx";
export default function FormModal({setShowComplainForm}) {
  const [department, setdepartment] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [deptList,setDeptList] = useState([]);
  const {setAlertOptions} = useContext(alertContext);
  const [attachment, setAttachment] = useState(null);
  const handleSubmit = async (e) => {
    e.preventDefault();
    // replace with real submit logic
    let model = {  subject: subject, message: message,deptId :department };
    try {

      await postComplain(model);
      setdepartment("");
      setSubject("");
      setMessage("");
      setAlertOptions({
            msg: "Complaint Filed.",
        type: "success",
      })
    } catch (error) {
alertContextOptions.setAlertOptions({
        msg: error.msg || "Failed to update complaint status.",
        type: "error",
      });
    }

    // clear after send (optional)
  };
  const handleFetchDepartment =  async ()=>{
    let res = await fetchDepartments();
    setDeptList(res);
  }
  useEffect(()=>{
    if(deptList){
      handleFetchDepartment();
    }
  },[]);
  const handleFileSelect = ()=>{
    
  }

  return <div className="w-screen h-screen bg-white/85 absolute top-0 flex justify-center items-center">
    { 
      <div className="bg-white rounded-2xl shadow-2xl shadow-gray-300 flex flex-col h-[90vh] max-h-[90vh] w-[90vh] ">

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b-gray-200 border-b sticky top-0 z-10">
          <h3 className="text-sm font-semibold text-gray-800">
            New Complaint
          </h3>
          <button
            type="button"
            onClick={() => setShowComplainForm(prev=> !prev)}
            className="p-2 rounded-full hover:text-5xl cursor-pointer transition font-extrabold text-4xl"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-4 py-3 space-y-4"
        >
          {/* department */}
          <div>
            <label className="block text-xs font-semibold text-gray-700">
              Department
            </label>
            <select
              value={department}
              onChange={(e) => setdepartment(e.target.value)}
              required
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
            >
              <option value="">Select department</option>
              { deptList?.map((dep)=>{
              return (
            <option value={dep.name}>{dep.name}</option>
          )
              }) }
             
            </select>
          </div>

          {/* Subject */}
          <div>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              required
              className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-indigo-600"
            />
          </div>

          {/* Message */}
          <div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={8}
              placeholder="Write your complaint..."
              required
              className="w-full resize-none text-sm focus:outline-none border border-gray-200 rounded-md p-2 focus:ring-2 focus:ring-indigo-300"
            />
          </div>
            <label className="font-semibold text-sm">Attachments:</label>
          <div className="flex justify-start items-center gap-5">
           <p>No file choosen</p>
            <input type="file" name="attachment" id="" className="hidden"/>
            <img src={""} className="w-50 h-50" alt="" />
           <button
            type="button"
            onClick={() => {
              
            }}
            className="text-sm text-gray-500 transition border-gray-400 border px-8 py-1 rounded-4xl hover:bg-gray-500 hover:text-white"
          >
            Select a file
          </button>

          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-4 bg-white sticky bottom-0 z-10">
          <button
            type="button"
            onClick={() => {
              setdepartment("");
              setSubject("");
              setMessage("");
            }}
            className="text-sm text-gray-500 transition border-gray-400 border px-8 py-2 rounded-4xl hover:bg-gray-500 hover:text-white"
          >
            Discard
          </button>

<Button
event={handleSubmit}
text= {"Submit Complaint"}
/>
        </div>
      </div>
   }
  </div>



}
