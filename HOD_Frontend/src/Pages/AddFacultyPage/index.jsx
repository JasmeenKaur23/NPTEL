import React from "react";
import AddFacultyForm from "../../Components/AddFacultyForm/index.jsx"

const AddFacultyPage = () => {
  return (
    <div className="max-w-md mx-auto p-6">

      <h2 className="text-2xl font-bold mb-6">
        Add New Faculty
      </h2>

      <AddFacultyForm />

    </div>
  );
};

export default AddFacultyPage;