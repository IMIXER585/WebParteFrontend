import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { toast } from "sonner";
import CategoryService from "../../../services/CategoryService";
import { MdAddCircle } from "react-icons/md";
import { FaRegEdit, FaTrash, FaSave } from "react-icons/fa";

function CategoryForm({ onCategoryChanged }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [priorityLevel, setPriorityLevel] = useState("");
  const [description, setDescription] = useState("");
  const [updateId, setUpdateId] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const clearFields = () => {
    setName("");
    setType("");
    setPriorityLevel("");
    setDescription("");
    setUpdateId("");
    setIsUpdating(false);
  };

  const validateFields = () => {
    if (!name || !type || !priorityLevel || !description) {
      toast.error("Todos los campos son obligatorios.");
      return false;
    }
    return true;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!validateFields()) return;

    try {
      await CategoryService.save({
        name,
        type,
        priorityLevel,
        description
      });

      toast.success("Categoría registrada correctamente.");
      clearFields();
      onCategoryChanged();
    } catch {
      toast.error("Error al registrar la categoría.");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!updateId) return toast.error("Ingrese un ID para actualizar.");
    if (!validateFields()) return;

    try {
      await CategoryService.update(updateId, {
        name,
        type,
        priorityLevel,
        description
      });

      toast.success("Categoría actualizada correctamente.");
      clearFields();
      onCategoryChanged();
    } catch {
      toast.error("Error al actualizar la categoría.");
    }
  };

  const handleDelete = async () => {
    if (!updateId) return toast.error("Ingrese un ID para eliminar.");

    try {
      await CategoryService.delete(updateId);
      toast.success("Categoría eliminada correctamente.");
      clearFields();
      onCategoryChanged();
    } catch {
      toast.error("Error al eliminar la categoría.");
    }
  };

  return (
    <form onSubmit={isUpdating ? handleUpdate : handleSave}>
      <fieldset className="p-3 bg-light rounded border">
        <legend className="fw-bold">Gestión de Categorías</legend>

        <div className="row">

          <div className="col-md-3">
            <label>Nombre</label>
            <input
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label>Tipo</label>
            <input
              className="form-control"
              value={type}
              onChange={(e) => setType(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label>Nivel de prioridad</label>
            <select
              className="form-select"
              value={priorityLevel}
              onChange={(e) => setPriorityLevel(e.target.value)}
            >
              <option value="">[Seleccionar]</option>
              <option value="Alto">Alto</option>
              <option value="Medio">Medio</option>
              <option value="Bajo">Bajo</option>
            </select>
          </div>

          <div className="col-md-3">
            <label>Descripción</label>
            <input
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

        </div>

        <div className="d-flex justify-content-center gap-3 mt-3">
          <button type="submit" className="btn btn-danger">
            <MdAddCircle className="me-2" /> Registrar
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIsUpdating(true)}
          >
            <FaRegEdit className="me-2" /> Actualizar
          </button>

          <button
            type="button"
            className="btn btn-warning"
            onClick={handleDelete}
          >
            <FaTrash className="me-2" /> Eliminar
          </button>

          {isUpdating && (
            <button type="submit" className="btn btn-success">
              <FaSave className="me-2" /> Guardar cambios
            </button>
          )}
        </div>
      </fieldset>
    </form>
  );
}

export default CategoryForm;
