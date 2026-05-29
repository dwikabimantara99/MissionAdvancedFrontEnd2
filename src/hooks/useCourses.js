import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createCourse as createCourseAction,
  editCourse as editCourseAction,
  fetchCourses as fetchCoursesAction,
  removeCourse as removeCourseAction,
  selectCoursesState
} from "../store/redux/courseSlice.js";

export function useCourses() {
  const dispatch = useDispatch();
  const { courses, error, isMutating, status } = useSelector(selectCoursesState);

  const fetchCourses = useCallback(() => {
    return dispatch(fetchCoursesAction());
  }, [dispatch]);

  const createCourse = useCallback(
    (course) => {
      return dispatch(createCourseAction(course)).unwrap();
    },
    [dispatch]
  );

  const editCourse = useCallback(
    (courseId, course) => {
      return dispatch(editCourseAction({ courseId, course })).unwrap();
    },
    [dispatch]
  );

  const removeCourse = useCallback(
    (courseId) => {
      return dispatch(removeCourseAction(courseId)).unwrap();
    },
    [dispatch]
  );

  useEffect(() => {
    if (status === "idle") {
      fetchCourses();
    }
  }, [fetchCourses, status]);

  return {
    courses,
    createCourse,
    editCourse,
    error,
    isLoading: status === "loading",
    isMutating,
    refreshCourses: fetchCourses,
    removeCourse,
    status
  };
}
