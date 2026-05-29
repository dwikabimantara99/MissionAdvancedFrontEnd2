import { configureStore } from "@reduxjs/toolkit";
import courseReducer from "./courseSlice.js";
import learningPlanReducer from "./learningPlanSlice.js";

export const store = configureStore({
  reducer: {
    courses: courseReducer,
    learningPlans: learningPlanReducer
  }
});
