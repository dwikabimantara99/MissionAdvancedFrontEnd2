import { useState } from "react";
import { ArrowRight, Check, Loader2, Plus, RefreshCw, RotateCcw, WifiOff } from "lucide-react";
import Button from "./Button.jsx";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import LearningPlanner from "./LearningPlanner.jsx";
import ListView from "./ListView.jsx";
import Newsletter from "./Newsletter.jsx";
import { categories } from "../data/courses.js";
import { useCourses } from "../hooks/useCourses.js";

const emptyCourse = {
  title: "",
  instructor: "",
  role: "",
  category: "Pemasaran",
  price: "Rp 300K",
  image: "/assets/course-finance.png",
  avatar: "/assets/avatar-jenna.png",
  rating: "3.5 (86)"
};

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [courseForm, setCourseForm] = useState(emptyCourse);
  const [editingCourseId, setEditingCourseId] = useState(null);
  const {
    courses: courseList,
    createCourse,
    editCourse,
    error,
    isLoading,
    isMutating,
    refreshCourses,
    removeCourse
  } = useCourses();

  const resetForm = () => {
    setCourseForm(emptyCourse);
    setEditingCourseId(null);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setCourseForm((currentCourse) => ({
      ...currentCourse,
      [name]: value
    }));
  };

  const handleCourseSubmit = async (event) => {
    event.preventDefault();

    const nextCourse = {
      ...courseForm,
      title: courseForm.title.trim() || "Kelas Video Belajar",
      instructor: courseForm.instructor.trim() || "Mentor Videobelajar",
      role: courseForm.role.trim() || "Professional Mentor",
      price: courseForm.price.trim() || "Rp 300K"
    };

    try {
      if (editingCourseId !== null) {
        await editCourse(editingCourseId, nextCourse);
      } else {
        await createCourse(nextCourse);
      }

      resetForm();
    } catch {
      // Error state is handled centrally in Redux so the form can keep user input.
    }
  };

  const handleEditCourse = (course) => {
    setEditingCourseId(course.id);
    setCourseForm({
      title: course.title,
      instructor: course.instructor,
      role: course.role,
      category: course.category,
      price: course.price,
      image: course.image,
      avatar: course.avatar,
      rating: course.rating
    });
  };

  const handleDeleteCourse = async (courseId) => {
    try {
      await removeCourse(courseId);

      if (courseId === editingCourseId) {
        resetForm();
      }
    } catch {
      // Optimistic delete is reverted by the store when the API request fails.
    }
  };

  return (
    <div className="page-shell">
      <Header />
      <main>
        <section className="container hero">
          <div className="hero-panel">
            <div className="hero-copy">
              <h1>Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!</h1>
              <p>
                Temukan ilmu baru yang menarik dan mendalam melalui koleksi video
                pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat
                berpartisipasi dalam latihan interaktif yang akan meningkatkan
                pemahaman Anda.
              </p>
              <Button variant="success" className="hero-button">
                Temukan Video Course untuk Dipelajari!
                <ArrowRight size={20} />
              </Button>
            </div>
          </div>
        </section>

        <section
          className="container course-section"
          aria-busy={isLoading || isMutating}
          aria-labelledby="course-heading"
        >
          <div className="section-heading">
            <h2 id="course-heading">Koleksi Video Pembelajaran Unggulan</h2>
            <p>Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!</p>
          </div>

          <div className="category-tabs" role="tablist" aria-label="Kategori kelas">
            {categories.map((category) => (
              <button
                className={activeCategory === category ? "active" : ""}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <section className="course-manager" aria-label="Kelola data course">
            <div className="manager-header">
              <div>
                <h3>{editingCourseId !== null ? "Edit Course" : "Tambah Course"}</h3>
                <span>{isLoading ? "Mengambil data course..." : `${courseList.length} course tersedia`}</span>
              </div>
              <div className="manager-actions">
                <Button
                  aria-label="Ambil ulang data course"
                  className="manager-sync"
                  disabled={isLoading || isMutating}
                  onClick={refreshCourses}
                  title="Ambil ulang data course"
                  variant="ghost"
                >
                  <RefreshCw size={18} />
                  Sync
                </Button>
                <Button
                  className="manager-reset"
                  disabled={isMutating}
                  onClick={resetForm}
                  variant="ghost"
                >
                  <RotateCcw size={18} />
                  Reset
                </Button>
              </div>
            </div>

            {error ? (
              <div className="api-alert" role="alert">
                <WifiOff size={20} />
                <span>{error}</span>
              </div>
            ) : null}

            <form className="course-form" onSubmit={handleCourseSubmit}>
              <label className="field">
                <span>Judul Course</span>
                <input
                  disabled={isMutating}
                  name="title"
                  onChange={handleFormChange}
                  placeholder="Big 4 Auditor Financial Analyst"
                  value={courseForm.title}
                />
              </label>
              <label className="field">
                <span>Nama Mentor</span>
                <input
                  disabled={isMutating}
                  name="instructor"
                  onChange={handleFormChange}
                  placeholder="Jenna Ortega"
                  value={courseForm.instructor}
                />
              </label>
              <label className="field">
                <span>Role Mentor</span>
                <input
                  disabled={isMutating}
                  name="role"
                  onChange={handleFormChange}
                  placeholder="Senior Accountant"
                  value={courseForm.role}
                />
              </label>
              <label className="field">
                <span>Kategori</span>
                <select
                  disabled={isMutating}
                  name="category"
                  onChange={handleFormChange}
                  value={courseForm.category}
                >
                  {categories.slice(1).map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Harga</span>
                <input
                  disabled={isMutating}
                  name="price"
                  onChange={handleFormChange}
                  placeholder="Rp 300K"
                  value={courseForm.price}
                />
              </label>
              <div className="course-form-actions">
                <Button disabled={isLoading || isMutating} variant="success" type="submit">
                  {isMutating ? (
                    <Loader2 className="spin-icon" size={18} />
                  ) : editingCourseId !== null ? (
                    <Check size={18} />
                  ) : (
                    <Plus size={18} />
                  )}
                  {editingCourseId !== null ? "Simpan" : "Tambah"}
                </Button>
              </div>
            </form>
          </section>

          <ListView
            activeCategory={activeCategory}
            allCategory={categories[0]}
            disabled={isMutating}
            isLoading={isLoading}
            onDelete={handleDeleteCourse}
            onEdit={handleEditCourse}
          />
        </section>

        <LearningPlanner />

        <div className="container">
          <Newsletter />
        </div>
      </main>
      <Footer />
    </div>
  );
}
