import { Pencil, Trash2 } from "lucide-react";
import Rating from "./Rating.jsx";

export default function CourseCard({ course, disabled = false, onDelete, onEdit }) {
  return (
    <article className="course-card">
      <img className="course-image" src={course.image} alt="" />
      <div className="course-content">
        <div className="course-title-row">
          <h3>{course.title}</h3>
          <div className="card-actions">
            <button
              aria-label={`Edit ${course.title}`}
              className="card-action"
              disabled={disabled}
              onClick={() => onEdit(course)}
              title="Edit course"
              type="button"
            >
              <Pencil size={18} />
            </button>
            <button
              aria-label={`Hapus ${course.title}`}
              className="card-action card-action--danger"
              disabled={disabled}
              onClick={() => onDelete(course.id)}
              title="Hapus course"
              type="button"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
        <div className="mentor">
          <img src={course.avatar} alt="" />
          <div>
            <strong>{course.instructor}</strong>
            <span>{course.role}</span>
          </div>
        </div>
        <div className="course-meta">
          <Rating value={course.rating} />
          <strong className="price">{course.price}</strong>
        </div>
      </div>
    </article>
  );
}
