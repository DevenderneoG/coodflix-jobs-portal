"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobDetails } from "../../store/jobs/jobsSlice"; // <-- import your job fetch action
import Loader from "../../components/common/Loader";

const JobDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  // Select job details from Redux store
  const selectedJob = useSelector((state) => state.jobs.selectedJob);
  const status = useSelector((state) => state.jobs.status);
  const error = useSelector((state) => state.jobs.error);

  useEffect(() => {
    if (id) {
      dispatch(fetchJobDetails(id)); // <-- fetch job details
    }
  }, [dispatch, id]);

  if (status === "loading") return <Loader />;
  if (status === "failed") return <p>Error: {error}</p>;

  return (
    <>
      {selectedJob ? (
        <div>
          <h1 className="text-3xl text-black font-bold mb-4">
            {selectedJob.jobtitle}
          </h1>
          <div className="w-full max-w-full rounded-sm border border-[#e2e8f0] bg-white shadow-default dark:border-[#313d4a] dark:bg-[#313d4a] p-4">
            <p>
              <b>Company Name:</b> {selectedJob.companyname}
            </p>
            <p>
              <b>Location:</b> {selectedJob.location}
            </p>
            <p>
              <b>Salary:</b> {selectedJob.salary}
            </p>
            <p>
              <b>Job Type:</b> {selectedJob.jobtype}
            </p>
            <p>
              <b>Description:</b> {selectedJob.jobdescription}
            </p>
            {Array.isArray(selectedJob.qualifications) &&
              selectedJob.qualifications.length > 0 && (
                <div>
                  <b>Qualifications:</b>
                  <ul className="list-disc pl-5 mb-2">
                    {selectedJob.qualifications.map((qualification, index) => (
                      <li key={index}>{qualification}</li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
          {/* Add more job fields as needed */}
        </div>
      ) : (
        <p>No job data found.</p>
      )}
    </>
  );
};

export default JobDetails;
