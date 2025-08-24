import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchJobs = createAsyncThunk("jobs/fetchJobs", async () => {
  const response = await axios.get("https://coodflix-jobs.vercel.app/jobs");
  return response.data;
});

export const fetchJobDetails = createAsyncThunk(
  "jobs/fetchjobDetail",
  async (jobId) => {
    const response = await axios.get(
      `https://coodflix-jobs.vercel.app/jobs/${jobId}`
    );
    return response.data;
  }
);

export const addJobs = createAsyncThunk(
  "jobs/addJobs",
  async (jobsData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "https://coodflix-jobs.vercel.app/job",
        jobsData
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// export const removeLeads = createAsyncThunk(
//   "lead/removeLeads",
//   async ({ id }, { rejectWithValue }) => {
//     try {
//       const response = await axios.delete(
//         `https://codeflix-crm-backend.vercel.app/leads/${id}`
//       );
//       return id;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message);
//     }
//   }
// );

export const jobsSlice = createSlice({
  name: "job",
  initialState: {
    jobs: [],
    // leads: [],
    // statusLeads: [],
    selectedJob: null,
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.jobs = action.payload;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(fetchJobDetails.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchJobDetails.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.selectedJob = action.payload;
      })
      .addCase(fetchJobDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(addJobs.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addJobs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.jobs.push(action.payload);
      })
      .addCase(addJobs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })
    //   .addCase(removeLeads.fulfilled, (state, action) => {
    //   state.leads = state.leads.filter((lead) => lead._id !== action.payload);
    // });
  },
});

export const {} = jobsSlice.actions;

export default jobsSlice.reducer;
