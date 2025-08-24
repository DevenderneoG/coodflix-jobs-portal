import { useDispatch } from "react-redux";
import { removeJobs } from "../store/jobs/jobsSlice"; 
import toast from "react-hot-toast";
import Link from "next/link";
import { useState } from "react";

const CardDataStats = ({
  jobtitle,
  companyname,
  location,
  jobtype,
  jobId,
  children,
}) => {
  const dispatch = useDispatch();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = () => {
    if (!jobId) {
      toast.error("Invalid job ID");
      return;
    }
    setDeleting(true);
    dispatch(removeJobs({ id: jobId }))
      .unwrap()
      .then(() => toast.success("Job deleted successfully!"))
      .catch((err) =>
        toast.error("Failed to delete job: " + (err?.message || "Unknown error"))
      )
      .finally(() => setDeleting(false));
  };

  return (
    <div className="rounded-sm border border-[#e2e8f0] bg-white py-6 px-7.5 shadow-default dark:border-[#313d4a] dark:bg-[#313d4a] h-full">
      <div className="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-[#eff2f7] dark:bg-[#313d4a]">
        {children}
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <h4 className="text-2xl font-bold text-black dark:text-[#313d4a] mb-4">
            {jobtitle}
          </h4>
          <p className="text-lg font-medium">
            <b>Company Name:</b> {companyname}
          </p>
          <p className="text-lg font-medium">
            <b>Location:</b> {location}
          </p>
          <p className="text-lg font-medium">
            <b>Job Type:</b> {jobtype}
          </p>
        </div>
      </div>
      <div className="flex md:flex-row flex-col gap-4 mt-4">
        <Link
          href={`/jobdetails/${jobId}`}
          className="btn btn-primary text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 min-w-[142px] inline-block text-center"
        >
          See Details
        </Link>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="btn btn-danger text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-red-600 dark:hover:bg-red-700 focus:outline-none dark:focus:ring-blue-800 min-w-[142px] inline-block text-center"
        >
          {deleting ? "Deleting..." : "Delete Job"}
        </button>
      </div>
    </div>
  );
};

export default CardDataStats;
