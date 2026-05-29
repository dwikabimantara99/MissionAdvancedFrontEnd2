import { useMemo, useState } from "react";
import {
  BarChart3,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock3,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Target,
  Trash2,
  WifiOff
} from "lucide-react";
import Button from "./Button.jsx";
import { learningStatuses } from "../data/learningPlan.js";
import { useLearningPlans } from "../hooks/useLearningPlans.js";

const dayOptions = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const categoryOptions = ["Pemasaran", "Desain", "Pengembangan Diri", "Bisnis"];
const priorityOptions = ["Rendah", "Sedang", "Tinggi"];

const emptyPlan = {
  title: "",
  category: "Pengembangan Diri",
  day: "Senin",
  duration: 45,
  status: "Belum Mulai",
  priority: "Sedang"
};

function statusClass(status) {
  return status.toLowerCase().replaceAll(" ", "-");
}

export default function LearningPlanner() {
  const [planForm, setPlanForm] = useState(emptyPlan);
  const [editingPlanId, setEditingPlanId] = useState(null);
  const {
    createPlan,
    editPlan,
    error,
    isLoading,
    isMutating,
    plans,
    refreshPlans,
    removePlan
  } = useLearningPlans();

  const summary = useMemo(() => {
    const completed = plans.filter((plan) => plan.status === "Selesai").length;
    const running = plans.filter((plan) => plan.status === "Berjalan").length;
    const totalMinutes = plans.reduce((total, plan) => total + Number(plan.duration), 0);
    const progress = plans.length === 0 ? 0 : Math.round((completed / plans.length) * 100);

    return {
      completed,
      running,
      totalHours: Math.round((totalMinutes / 60) * 10) / 10,
      progress
    };
  }, [plans]);

  const resetPlanForm = () => {
    setPlanForm(emptyPlan);
    setEditingPlanId(null);
  };

  const handlePlanChange = (event) => {
    const { name, value } = event.target;
    setPlanForm((currentPlan) => ({
      ...currentPlan,
      [name]: name === "duration" ? Number(value) : value
    }));
  };

  const handlePlanSubmit = async (event) => {
    event.preventDefault();

    const nextPlan = {
      ...planForm,
      title: planForm.title.trim() || "Target belajar baru",
      duration: Math.max(Number(planForm.duration), 15)
    };

    try {
      if (editingPlanId !== null) {
        await editPlan(editingPlanId, nextPlan);
      } else {
        await createPlan(nextPlan);
      }

      resetPlanForm();
    } catch {
      // Store keeps the API error visible while the form preserves the current input.
    }
  };

  const handleEditPlan = (plan) => {
    setEditingPlanId(plan.id);
    setPlanForm({
      title: plan.title,
      category: plan.category,
      day: plan.day,
      duration: plan.duration,
      status: plan.status,
      priority: plan.priority
    });
  };

  const handleDeletePlan = async (planId) => {
    try {
      await removePlan(planId);

      if (editingPlanId === planId) {
        resetPlanForm();
      }
    } catch {
      // Optimistic delete is reverted by the store when the API request fails.
    }
  };

  const handleNextStatus = async (plan) => {
    const currentStatusIndex = learningStatuses.indexOf(plan.status);
    const nextStatus = learningStatuses[(currentStatusIndex + 1) % learningStatuses.length];

    try {
      await editPlan(plan.id, { ...plan, status: nextStatus });
    } catch {
      // Error state is handled centrally in the store.
    }
  };

  return (
    <section
      className="container planner-section"
      aria-busy={isLoading || isMutating}
      aria-labelledby="planner-heading"
    >
      <div className="planner-board">
        <div className="planner-summary">
          <span className="planner-kicker">
            <CalendarCheck2 size={18} />
            Learning Planner
          </span>
          <div>
            <h2 id="planner-heading">Rencana Belajar Mingguan</h2>
            <p>Minggu ini: latihan konsisten, review modul, dan sesi praktik singkat.</p>
          </div>

          <div className="planner-meter" style={{ "--progress": `${summary.progress}%` }}>
            <span>{summary.progress}%</span>
            <small>Selesai</small>
          </div>

          <div className="planner-metrics" aria-label="Ringkasan rencana belajar">
            <div className="planner-metric">
              <Target size={20} />
              <strong>{plans.length}</strong>
              <span>Target</span>
            </div>
            <div className="planner-metric">
              <BarChart3 size={20} />
              <strong>{summary.running}</strong>
              <span>Berjalan</span>
            </div>
            <div className="planner-metric">
              <Clock3 size={20} />
              <strong>{summary.totalHours}j</strong>
              <span>Durasi</span>
            </div>
          </div>
        </div>

        <div className="planner-workspace">
          <div className="planner-toolbar">
            <div>
              <h3>{editingPlanId !== null ? "Edit Target" : "Target Baru"}</h3>
              <span>
                {isLoading ? "Mengambil data target..." : `${summary.completed} target selesai`}
              </span>
            </div>
            <div className="planner-toolbar-actions">
              <Button
                aria-label="Ambil ulang data planner"
                className="planner-sync"
                disabled={isLoading || isMutating}
                onClick={refreshPlans}
                title="Ambil ulang data planner"
                variant="ghost"
              >
                <RefreshCw size={18} />
                Sync
              </Button>
              <Button
                className="planner-reset"
                disabled={isMutating}
                onClick={resetPlanForm}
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

          <form className="planner-form" onSubmit={handlePlanSubmit}>
            <label className="field planner-title-field">
              <span>Target Belajar</span>
              <input
                disabled={isMutating}
                name="title"
                onChange={handlePlanChange}
                placeholder="Selesaikan modul React"
                value={planForm.title}
              />
            </label>
            <label className="field">
              <span>Kategori</span>
              <select
                disabled={isMutating}
                name="category"
                onChange={handlePlanChange}
                value={planForm.category}
              >
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Hari</span>
              <select
                disabled={isMutating}
                name="day"
                onChange={handlePlanChange}
                value={planForm.day}
              >
                {dayOptions.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Durasi</span>
              <input
                disabled={isMutating}
                min="15"
                name="duration"
                onChange={handlePlanChange}
                step="15"
                type="number"
                value={planForm.duration}
              />
            </label>
            <label className="field">
              <span>Status</span>
              <select
                disabled={isMutating}
                name="status"
                onChange={handlePlanChange}
                value={planForm.status}
              >
                {learningStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Prioritas</span>
              <select
                disabled={isMutating}
                name="priority"
                onChange={handlePlanChange}
                value={planForm.priority}
              >
                {priorityOptions.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </label>
            <Button
              className="planner-submit"
              disabled={isLoading || isMutating}
              type="submit"
              variant="success"
            >
              {isMutating ? (
                <Loader2 className="spin-icon" size={18} />
              ) : editingPlanId !== null ? (
                <Check size={18} />
              ) : (
                <Plus size={18} />
              )}
              {editingPlanId !== null ? "Simpan" : "Tambah"}
            </Button>
          </form>

          <div className="planner-list" aria-label="Daftar rencana belajar">
            {isLoading ? (
              <p className="loading-state">
                <Loader2 className="spin-icon" size={20} />
                Memuat target belajar dari MockAPI...
              </p>
            ) : plans.length > 0 ? (
              plans.map((plan) => (
                <article className="planner-item" key={plan.id}>
                  <button
                    aria-label={`Ubah status ${plan.title}`}
                    className={`planner-status planner-status--${statusClass(plan.status)}`}
                    disabled={isMutating}
                    onClick={() => handleNextStatus(plan)}
                    title="Ubah status"
                    type="button"
                  >
                    <CheckCircle2 size={20} />
                  </button>
                  <div className="planner-item-copy">
                    <div className="planner-item-heading">
                      <h3>{plan.title}</h3>
                      <span className={`priority-pill priority-pill--${plan.priority.toLowerCase()}`}>
                        {plan.priority}
                      </span>
                    </div>
                    <div className="planner-item-meta">
                      <span>{plan.category}</span>
                      <span>{plan.day}</span>
                      <span>{plan.duration} menit</span>
                      <span>{plan.status}</span>
                    </div>
                  </div>
                  <div className="planner-actions">
                    <button
                      aria-label={`Edit target ${plan.title}`}
                      className="card-action"
                      disabled={isMutating}
                      onClick={() => handleEditPlan(plan)}
                      title="Edit target"
                      type="button"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      aria-label={`Hapus target ${plan.title}`}
                      className="card-action card-action--danger"
                      disabled={isMutating}
                      onClick={() => handleDeletePlan(plan.id)}
                      title="Hapus target"
                      type="button"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <p className="planner-empty">Belum ada target belajar minggu ini.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
