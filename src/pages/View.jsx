import { useContext, useEffect, useState } from "react";
import complainContext from "../context/ComplainContext";
import alertContext from "../context/AlertContext";
import Card from "../components/Card";
import { fetchComplains, deleteComplainById } from "../api/complain";
import Button from "../components/Button";
import { Plus} from "lucide-react";
import FormModal from "../components/FormModal";
import userContext from "../context/UserContext";
const View = () => {
  const { complainsData, setComplainsData } = useContext(complainContext);
  const { setAlertOptions } = useContext(alertContext);
  const {user,setUser} = useContext(userContext)
  const [filterStatus, setFilterStatus] = useState("all");
const [showComplainForm, setShowComplainForm] = useState(false);
  // Fetch Complaints
  const fetchComplain = async () => {
    try {
      const data = await fetchComplains();

      if (!data) {
        setAlertOptions({
          msg: "Failed to fetch complaints.",
          type: "error",
        });
        return;
      }

      setComplainsData(data);
    } catch (error) {
      setAlertOptions({
        msg: "Something went wrong while fetching complaints.",
        type: "error",
      });
    }
  };

  // Delete Complaint
  const deleteComplaint = async (complaintId) => {
    try {
      await deleteComplainById(complaintId);

      setComplainsData((prev) =>
        prev.filter((complain) => complain._id !== complaintId)
      );

      setAlertOptions({
        msg: "Complaint deleted successfully.",
        type: "success",
      });
    } catch (error) {
      setAlertOptions({
        msg: "Failed to delete complaint.",
        type: "error",
      });
    }
  };

  useEffect(() => {
    fetchComplain();
  }, []);

  // Filter Logic
  const filteredComplaints =
    filterStatus === "all"
      ? complainsData
      : complainsData.filter(
        (complain) =>
          complain.status.toLowerCase() === filterStatus.toLowerCase()
      );

  return (
    <div className="space-y-6 flex flex-col align-middle justify-start items-center">

      
      
      <div className="table-wrapper rounded-xl shadow-2xs w-full  bg-white p-5">
        <div className="filter-head flex justify-between align-middle">

        <div className="flex flex-wrap gap-3 justify-center p-4">
        {["all", "pending", "in progress", "fulfilled"].map((status) => (
          <button
          key={status}
          onClick={() => setFilterStatus(status)}
          className={`px-4 rounded-lg capitalize transition outline-gray-300 outline  ${filterStatus === status
            ? "bg-gray-300 text-white"
            : "bg-white hover:bg-gray-300"
            }`}
            >
            {status}
          </button>
        ))}
      </div>
    { user.role != "Admin"?<div className="flex justify-center items-center ml-50">

        {/* <Button text={"Create Complain"}
        height = {40}
        width = {30}
        /> */}
      <button onClick={()=>setShowComplainForm(prev => !prev)} className="h-8 w-50 outline-gray-300 outline font-semibold flex justify-center items-center gap-2 rounded-2xl text-2xl text-gray-500 hover:bg-gray-500 hover:text-white transition-all ease-in-out cursor-pointer">
        Create Complain
        <Plus/>
        </button>
        </div>:""}
        </div>
       <table className="w-full" >
        <thead>
          <tr className="bg-gray1200 border-b-1 border-gray-200">
            <th className="text-[15px] font-semibold p-3 text-gray-500 border-r-1 border-gray-300 max-w-xl m-1"  colSpan={5}>Department</th>
            <th className="text-[15px] font-semibold p-3 text-gray-500 border-r-1 border-gray-300 max-w-xs m-1"  colSpan={5}>Subject</th>
            <th className="text-[15px] font-semibold p-3 text-gray-500 border-r-1 border-gray-300  max-w-xs m-1"  colSpan={5}>Complained At</th>
            <th className="text-[15px] font-semibold p-3 text-gray-500 max-w-xs border-r-1 border-gray-300 m-1"  colSpan={5}>Status</th>
            <th className="text-[15px] font-semibold p-3 text-gray-500 max-w-xs">Action</th>
          </tr>
        </thead>
        <tbody >
          {complainsData.map((data)=>{
            return (
<tr key={data._id} className="border-b-1 border-gray-200">
           <td className="text-[18px] font-sans font-semibold text-center p-3 pr-5" colSpan={5}>{data.deptId.name}</td>
           <td className="text-[18px] font-sans font-normal text-center p-3 pr-8"  colSpan={5}>
           {data.subject }
            </td>
                <td className="text-[15px] font-sans font-normal text-center p-3 pr-8" colSpan={5}>{data.createdAt}</td>
           <td className="text-[15px] font-sans font-normal text-center p-3 pr-8" colSpan={5}>{data.status}</td>
           <td>
            <div className="flex justify-center items-center">

            <a className="p-1 bg-green-200 outline-emerald-500 outline rounded-full text-green-700 font-sans text-sm hover:bg-green-700 hover:text-green-200 transition-all ease-in-out"href={`/complaint/${data._id}`}>View</a>
            {/* <a className="p-1 bg-red-600 rounded-full text-white font-sans text-sm" href="">View</a> */}
            </div>
            </td>
          </tr>
            )
          })}
          
        </tbody>
       </table>
        </div>
{showComplainForm &&  <FormModal
      setShowComplainForm = {setShowComplainForm}
      />}
      </div>

     
  );
};

export default View;