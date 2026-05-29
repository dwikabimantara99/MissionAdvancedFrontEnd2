import { apiClient } from "./client.js";

const fallbackEndpoint = "courses";

function getEndpoint() {
  return import.meta.env.VITE_COURSES_ENDPOINT || fallbackEndpoint;
}

function normalizeCourse(course) {
  return {
    id: course.id,
    category: course.category || "Pengembangan Diri",
    title: course.title || "Kelas Video Belajar",
    instructor: course.instructor || "Mentor Videobelajar",
    role: course.role || "Professional Mentor",
    image: course.image || "/assets/course-finance.png",
    avatar: course.avatar || "/assets/avatar-jenna.png",
    rating: course.rating || "3.5 (86)",
    price: course.price || "Rp 300K"
  };
}

export async function getCourses() {
  const response = await apiClient.get(getEndpoint());
  const courses = Array.isArray(response.data) ? response.data : [];
  return courses.map(normalizeCourse).reverse();
}

export async function addCourse(course) {
  const response = await apiClient.post(getEndpoint(), course);
  return normalizeCourse(response.data);
}

export async function updateCourse(courseId, course) {
  const response = await apiClient.put(`${getEndpoint()}/${courseId}`, course);
  return normalizeCourse(response.data);
}

export async function deleteCourse(courseId) {
  await apiClient.delete(`${getEndpoint()}/${courseId}`);
  return courseId;
}
