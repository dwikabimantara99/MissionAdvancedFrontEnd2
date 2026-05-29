import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createPlan as createPlanAction,
  editPlan as editPlanAction,
  fetchPlans as fetchPlansAction,
  removePlan as removePlanAction,
  selectLearningPlansState
} from "../store/redux/learningPlanSlice.js";

export function useLearningPlans() {
  const dispatch = useDispatch();
  const { error, isMutating, plans, status } = useSelector(selectLearningPlansState);

  const fetchPlans = useCallback(() => {
    return dispatch(fetchPlansAction());
  }, [dispatch]);

  const createPlanFromApi = useCallback(
    (plan) => {
      return dispatch(createPlanAction(plan)).unwrap();
    },
    [dispatch]
  );

  const editPlanFromApi = useCallback(
    (planId, plan) => {
      return dispatch(editPlanAction({ planId, plan })).unwrap();
    },
    [dispatch]
  );

  const removePlanFromApi = useCallback(
    (planId) => {
      return dispatch(removePlanAction(planId)).unwrap();
    },
    [dispatch]
  );

  useEffect(() => {
    if (status === "idle") {
      fetchPlans();
    }
  }, [fetchPlans, status]);

  return {
    createPlan: createPlanFromApi,
    editPlan: editPlanFromApi,
    error,
    isLoading: status === "loading",
    isMutating,
    plans,
    refreshPlans: fetchPlans,
    removePlan: removePlanFromApi,
    status
  };
}
