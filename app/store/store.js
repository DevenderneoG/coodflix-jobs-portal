import { configureStore } from "@reduxjs/toolkit";
import { jobsSlice } from "./jobs/jobsSlice";

export default configureStore({
    reducer: {
        jobs: jobsSlice.reducer,
    }
})

