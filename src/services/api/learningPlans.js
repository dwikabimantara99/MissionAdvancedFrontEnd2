import { apiClient } from "./client.js";

const fallbackEndpoint = "learning-plans";

function getEndpoint() {
  return import.meta.env.VITE_LEARNING_PLANS_ENDPOINT || fallbackEndpoint;
}

function normalizeLearningPlan(plan) {
  return {
    id: plan.id,
    title: plan.title || "Target belajar baru",
    category: plan.category || "Pengembangan Diri",
    day: plan.day || "Senin",
    duration: Math.max(Number(plan.duration) || 45, 15),
    status: plan.status || "Belum Mulai",
    priority: plan.priority || "Sedang"
  };
}

export async function getLearningPlans() {
  const response = await apiClient.get(getEndpoint());
  const plans = Array.isArray(response.data) ? response.data : [];
  return plans.map(normalizeLearningPlan).reverse();
}

export async function addLearningPlan(plan) {
  const response = await apiClient.post(getEndpoint(), plan);
  return normalizeLearningPlan(response.data);
}

export async function updateLearningPlan(planId, plan) {
  const response = await apiClient.put(`${getEndpoint()}/${planId}`, plan);
  return normalizeLearningPlan(response.data);
}

export async function deleteLearningPlan(planId) {
  await apiClient.delete(`${getEndpoint()}/${planId}`);
  return planId;
}
