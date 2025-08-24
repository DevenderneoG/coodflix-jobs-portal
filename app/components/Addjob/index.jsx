"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addJobs} from "../../store/jobs/jobsSlice";
import { useParams, useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

const AddJob = ({ isEditMode = false }) => {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const { selectedJob } = useSelector((state) => state.jobs);

  const [formData, setFormData] = useState({
    jobtitle: "",
    companyname: "",
    location: "",
    salary: "",
    jobtype: "",
    jobdescription: "",
    qualifications: [""],
  });

  useEffect(() => {
    if (id) {
      dispatch(fetchJobDetails(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (id && selectedJob) {
      setFormData({
        ...selectedJob,
        qualifications: selectedJob.qualifications?.length
          ? selectedJob.qualifications
          : [""],
      });
    }
  }, [selectedJob, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQualificationChange = (index, value) => {
    setFormData((prev) => {
      const qualifications = [...prev.qualifications];
      qualifications[index] = value;
      return { ...prev, qualifications };
    });
  };

  const handleAddQualification = () => {
    setFormData((prev) => ({
      ...prev,
      qualifications: [...prev.qualifications, ""]
    }));
  };

  const handleRemoveQualification = (index) => {
    setFormData((prev) => {
      const qualifications = prev.qualifications.filter((_, i) => i !== index);
      return { ...prev, qualifications };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await dispatch(updateJob({ id, updatedData: formData })).unwrap();
        toast.success("Job updated successfully!");
      } else {
        await dispatch(addJobs(formData)).unwrap();
        toast.success("Job posted successfully!");
      }
      router.push("/");
    } catch (err) {
      toast.error("Failed to submit job: " + (err.message || "Unknown error"));
    }
  };

  return (
    <>
      <h2 className="text-2xl font-bold text-black mb-6">
        {isEditMode ? "Edit Job" : "Post a Job"}
      </h2>
      <Toaster position="top-center" reverseOrder={false} />
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
          <div className="flex flex-col gap-9">
            <div className="rounded-sm border border-[#e2e8f0] bg-white shadow-default dark:border-[#2e3a47] dark:bg-[#24303f]">
              <div className="border-b border-[#e2e8f0] py-4 px-6.5 dark:border-[#2e3a47]">
                <h3 className="font-medium text-black dark:text-white">
                  {isEditMode ? "Edit Job Form" : "Add New Job Form"}
                </h3>
              </div>
              <div className="p-6.5">
                <InputField
                  label="Job Title"
                  name="jobtitle"
                  required
                  value={formData.jobtitle}
                  onChange={handleChange}
                />
                <InputField
                  label="Company Name"
                  name="companyname"
                  required
                  value={formData.companyname}
                  onChange={handleChange}
                />
                <InputField
                  label="Location"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                />
                <InputField
                  label="Salary"
                  name="salary"
                  required
                  value={formData.salary}
                  onChange={handleChange}
                />
                <InputField
                  label="Job Type"
                  name="jobtype"
                  required
                  value={formData.jobtype}
                  onChange={handleChange}
                  placeholder="e.g. Full-time (Remote)"
                />
                <div className="mb-4.5">
                  <label className="mb-2.5 block text-black dark:text-white">
                    Job Description <span className="text-meta-1">*</span>
                  </label>
                  <textarea
                    name="jobdescription"
                    value={formData.jobdescription}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  />
                </div>
                <div className="mb-4.5">
                  <label className="mb-2.5 block text-black dark:text-white">
                    Qualifications <span className="text-meta-1">*</span>
                  </label>
                  {formData.qualifications.map((qualification, idx) => (
                    <div key={idx} className="flex items-center mb-2">
                      <input
                        type="text"
                        value={qualification}
                        required
                        onChange={(e) =>
                          handleQualificationChange(idx, e.target.value)
                        }
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder={`Qualification #${idx + 1}`}
                      />
                      {formData.qualifications.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveQualification(idx)}
                          className="ml-2 text-red-600 hover:text-red-800"
                          title="Remove"
                        >
                          &times;
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddQualification}
                    className="mt-2 text-blue-700 hover:text-blue-900 underline"
                  >
                    + Add Qualification
                  </button>
                </div>
                <button
                  type="submit"
                  className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 min-w-[142px] inline-block text-center"
                >
                  {isEditMode ? "Update Job" : "Post Job"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

const InputField = ({
  label,
  name,
  type = "text",
  required,
  value,
  onChange,
  placeholder,
}) => (
  <div className="mb-4.5">
    <label className="mb-2.5 block text-black dark:text-white">
      {label} {required && <span className="text-meta-1">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      required={required}
      onChange={onChange}
      placeholder={placeholder}
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
    />
  </div>
);

export default AddJob;
