import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchDataFromApi, editData } from "../../utils/api";

const UpdateStudentStatus = () => {

const { rollNo } = useParams();

const [student,setStudent] = useState(null);

const [isEnrolled,setIsEnrolled] = useState(false);
const [isRegistered,setIsRegistered] = useState(false);

useEffect(()=>{
 loadStudent();
},[]);

const loadStudent = async ()=>{
 const res = await fetchDataFromApi(`/api/students/${rollNo}`);

 if(res.success){
   setStudent(res.data);
   setIsEnrolled(res.data.isEnrolled);
   setIsRegistered(res.data.isRegistered);
 }
};

const updateStatus = async ()=>{

 const body = {
   isEnrolled,
   isRegistered
 };

 const res = await editData(`/api/students/updateStatus/${rollNo}`,body);

 if(res.success){
   alert("Status Updated");
 }
};

return(

<div className="p-6 max-w-md">

<h2 className="text-xl font-bold mb-4">
Update Student Status
</h2>

{student && (

<div className="space-y-4">

<div>
<b>Roll No :</b> {student.rollNo}
</div>

<div>
<b>Name :</b> {student.name}
</div>

<label className="flex gap-2">

<input
type="checkbox"
checked={isEnrolled}
onChange={(e)=>setIsEnrolled(e.target.checked)}
/>

Enrolled in Course

</label>

<label className="flex gap-2">

<input
type="checkbox"
checked={isRegistered}
disabled={!isEnrolled}
onChange={(e)=>setIsRegistered(e.target.checked)}
/>

Registered for NPTEL Exam

</label>

<button
onClick={updateStatus}
className="bg-blue-600 text-white px-4 py-2 rounded"
>

Update Status

</button>

</div>

)}

</div>
);

};

export default UpdateStudentStatus;