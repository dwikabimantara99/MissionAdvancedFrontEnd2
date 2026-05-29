import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addLearningPlan,
  deleteLearningPlan,
  getLearningPlans,
  updateLearningPlan
} from "../../services/api/learningPlans.js";

const initialState = {
  error: "",
  isMutating: false,
  plans: [],
  status: "idle"
};

function getErrorMessage(action) {
  return action.error?.message || "Terjadi kesalahan saat memproses data target belajar.";
}

export const fetchPlans = createAsyncThunk("learningPlans/fetchPlans", async () => {
  return getLearningPlans();
});

export const createPlan = createAsyncThunk("learningPlans/createPlan", async (plan) => {
  return addLearningPlan(plan);
});

export const editPlan = createAsyncThunk(
  "learningPlans/editPlan",
  async ({ planId, plan }) => {
    return updateLearningPlan(planId, plan);
  }
);

export const removePlan = createAsyncThunk("learningPlans/removePlan", async (planId) => {
  await deleteLearningPlan(planId);
  return planId;
});

const learningPlanSlice = createSlice({
  name: "learningPlans",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlans.pending, (state) => {
        state.error = "";
        state.status = "loading";
      })
      .addCase(fetchPlans.fulfilled, (state, action) => {
        state.plans = action.payload;
        state.status = "success";
      })
      .addCase(fetchPlans.rejected, (state, action) => {
        state.error = getErrorMessage(action);
        state.status = "error";
      })
      .addCase(createPlan.pending, (state) => {
        state.error = "";
        state.isMutating = true;
      })
      .addCase(createPlan.fulfilled, (state, action) => {
        state.isMutating = false;
        state.plans = [action.payload, ...state.plans];
      })
      .addCase(createPlan.rejected, (state, action) => {
        state.error = getErrorMessage(action);
        state.isMutating = false;
      })
      .addCase(editPlan.pending, (state) => {
        state.error = "";
        state.isMutating = true;
      })
      .addCase(editPlan.fulfilled, (state, action) => {
        state.isMutating = false;
        state.plans = state.plans.map((plan) =>
          plan.id === action.payload.id ? action.payload : plan
        );
      })
      .addCase(editPlan.rejected, (state, action) => {
        state.error = getErrorMessage(action);
        state.isMutating = false;
      })
      .addCase(removePlan.pending, (state) => {
        state.error = "";
        state.isMutating = true;
      })
      .addCase(removePlan.fulfilled, (state, action) => {
        state.isMutating = false;
        state.plans = state.plans.filter((plan) => plan.id !== action.payload);
      })
      .addCase(removePlan.rejected, (state, action) => {
        state.error = getErrorMessage(action);
        state.isMutating = false;
      });
  }
});

export const selectLearningPlansState = (state) => state.learningPlans;
export default learningPlanSlice.reducer;
