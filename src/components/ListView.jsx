import { useMemo } from "react";
import { Loader2 } from "lucide-react";
import { useSelector } from "react-redux";
import { selectCoursesState } from "../store/redux/courseSlice.js";
import CourseCard from "./CourseCard.jsx";

export default function ListView({
  activeCategory,
  allCategory,
  disabled,
  isLoading,
  onDelete,
  onEdit
}) {
  const { courses } = useSelector(selectCoursesState);

  const filteredCourses = useMemo(() => {
    if (activeCategory === allCategory) return courses;
    return courses.filter((course) => course.category === activeCategory);
  }, [activeCategory, allCategory, courses]);

  if (isLoading) {
    return (
      <div className="course-grid">
        <p className="loading-state">
          <Loader2 className="spin-icon" size={20} />
          Memuat course dari MockAPI...
        </p>
      </div>
    );
  }

  if (filteredCourses.length === 0) {
    return (
      <div className="course-grid">
        <p className="empty-state">
          {activeCategory === allCategory
            ? "Belum ada course dari API."
            : "Belum ada course pada kategori ini."}
        </p>
      </div>
    );
  }

  return (
    <div className="course-grid">
      {filteredCourses.map((course) => (
        <CourseCard
          course={course}
          disabled={disabled}
          key={course.id}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
