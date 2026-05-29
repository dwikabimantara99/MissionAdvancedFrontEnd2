import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addData, deleteData, editData, getData } from "../../services/api/index.js";

const initialState = {
  courses: [],
  error: "",
  isMutating: false,
  status: "idle"
};

function getErrorMessage(action) {
  return action.error?.message || "Terjadi kesalahan saat memproses data course.";
}

export const fetchCourses = createAsyncThunk("courses/fetchCourses", async () => {
  return getData();
});

export const createCourse = createAsyncThunk("courses/createCourse", async (course) => {
  return addData(course);
});

export const editCourse = createAsyncThunk(
  "courses/editCourse",
  async ({ courseId, course }) => {
    return editData(courseId, course);
  }
);

export const removeCourse = createAsyncThunk("courses/removeCourse", async (courseId) => {
  await deleteData(courseId);
  return courseId;
});

const courseSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.error = "";
        state.status = "loading";
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.courses = action.payload;
        state.status = "success";
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.error = getErrorMessage(action);
        state.status = "error";
      })
      .addCase(createCourse.pending, (state) => {
        state.error = "";
        state.isMutating = true;
      })
      .addCase(createCourse.fulfilled, (state, action) => {
        state.courses = [action.payload, ...state.courses];
        state.isMutating = false;
      })
      .addCase(createCourse.rejected, (state, action) => {
        state.error = getErrorMessage(action);
        state.isMutating = false;
      })
      .addCase(editCourse.pending, (state) => {
        state.error = "";
        state.isMutating = true;
      })
      .addCase(editCourse.fulfilled, (state, action) => {
        state.courses = state.courses.map((course) =>
          course.id === action.payload.id ? action.payload : course
        );
        state.isMutating = false;
      })
      .addCase(editCourse.rejected, (state, action) => {
        state.error = getErrorMessage(action);
        state.isMutating = false;
      })
      .addCase(removeCourse.pending, (state) => {
        state.error = "";
        state.isMutating = true;
      })
      .addCase(removeCourse.fulfilled, (state, action) => {
        state.courses = state.courses.filter((course) => course.id !== action.payload);
        state.isMutating = false;
      })
      .addCase(removeCourse.rejected, (state, action) => {
        state.error = getErrorMessage(action);
        state.isMutating = false;
      });
  }
});

export const selectCoursesState = (state) => state.courses;
export default courseSlice.reducer;
