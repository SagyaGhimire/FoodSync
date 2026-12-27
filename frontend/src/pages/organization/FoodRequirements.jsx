
import { useMemo, useState } from 'react'
import './FoodRequirements.css'

const initialCategories = [
  {
    id: 1,
    name: 'Cooked Meals',
    description: 'Hot rice, lentil, and vegetable meals ready for evening community distribution.',
    demand: 35,
    priority: 'High',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Vegetables',
    description: 'Fresh seasonal leafy greens, tomatoes, potatoes, and root vegetables.',
    demand: 20,
    priority: 'Medium',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Fruits',
    description: 'Whole bananas, apples, and citrus fruits for morning youth nutrition.',
    demand: 12,
    priority: 'Medium',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Bakery Items',
    description: 'Wholemeal loaves, rolls, and non-cream pastries suitable for next-day breakfast.',
    demand: 15,
    priority: 'High',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Packaged Food',
    description: 'Sealed dry grains, lentils, and unopened pantry staples.',
    demand: 8,
    priority: 'Low',
    status: 'Inactive',
  },
]

function FoodRequirements() {
  const [categories, setCategories] = useState(initialCategories)
  const [showModal, setShowModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    demand: '',
    priority: 'Medium',
    status: 'Active',
  })

  const totalDemand = useMemo(
    () =>
      categories.reduce(
        (total, category) => total + Number(category.demand || 0),
        0
      ),
    [categories]
  )

  const activeCount = categories.filter(
    (category) => category.status === 'Active'
  ).length

  const openAddModal = () => {
    setEditingCategory(null)
    setFormData({
      name: '',
      description: '',
      demand: '',
      priority: 'Medium',
      status: 'Active',
    })
    setShowModal(true)
  }

  const openEditModal = (category) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      description: category.description,
      demand: String(category.demand),
      priority: category.priority,
      status: category.status,
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingCategory(null)
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const newCategory = {
      ...formData,
      demand: Number(formData.demand),
    }

    if (editingCategory) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingCategory.id
            ? { ...category, ...newCategory }
            : category
        )
      )
    } else {
      setCategories((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...newCategory,
        },
      ])
    }

    closeModal()
  }

  return (
    <div className="food-requirements-page">

      <div className="food-requirements-header">
        <div>
          <div className="food-requirements-breadcrumb">
            <span>Aashish Foundation</span>
            <span>/</span>
            <strong>Food Requirements</strong>
          </div>

          <h1>Food Requirements</h1>
        </div>

        <button
          className="add-food-category-button"
          onClick={openAddModal}
        >
          <span>+</span>
          Add Food Category
        </button>
      </div>

      <main className="food-requirements-content">

        <p className="food-requirements-intro">
          Manage the food categories and requirements of Aashish Foundation.
          FoodSync uses these preferences when recommending recipient
          organisations to restaurants.
        </p>

        <section className="food-requirements-summary">

          <div className="food-requirement-stat">
            <span>Categories Accepted</span>
            <strong>{categories.length}</strong>
          </div>

          <div className="food-requirement-stat">
            <span>Active Requirements</span>
            <strong>{activeCount}</strong>
          </div>

          <div className="food-requirement-stat">
            <span>Current Daily Demand</span>
            <strong className="demand-stat">
              {totalDemand.toFixed(1)} kg
            </strong>
          </div>

          <div className="food-requirement-stat">
            <span>Recently Updated</span>
            <strong className="updated-stat">11 Dec 2026</strong>
          </div>

        </section>

        <section className="food-category-grid">

          {categories.map((category) => (
            <article className="food-category-card" key={category.id}>

              <div className="food-category-heading">
                <h2>{category.name}</h2>

                <span
                  className={`food-category-status ${category.status.toLowerCase()}`}
                >
                  {category.status}
                </span>
              </div>

              <p className="food-category-description">
                {category.description}
              </p>

              <div className="food-category-footer">

                <span>
                  Demand: <strong>{category.demand} kg/day</strong>
                  {' '}({category.priority})
                  {category.status === 'Inactive' && (
                    <span className="paused-label"> (Paused)</span>
                  )}
                </span>

                <button
                  className="edit-food-category-button"
                  onClick={() => openEditModal(category)}
                >
                  Edit
                </button>

              </div>

            </article>
          ))}

          {categories.length === 0 && (
            <div className="food-category-empty">
              No food categories have been added yet.
            </div>
          )}

        </section>

      </main>

      {showModal && (
        <div
          className="food-category-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="food-category-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="food-category-modal-header">
              <div>
                <span>Food Requirements</span>
                <h2>
                  {editingCategory ? 'Edit Food Category' : 'Add Food Category'}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="food-form-group">
                <label htmlFor="food-category-name">
                  Category Name
                </label>

                <input
                  id="food-category-name"
                  type="text"
                  name="name"
                  placeholder="e.g. Dairy Products"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  maxLength={50}
                />
              </div>

              <div className="food-form-group">
                <label htmlFor="food-category-description">
                  Description
                </label>

                <textarea
                  id="food-category-description"
                  name="description"
                  placeholder="Describe the food items accepted by your organisation..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  required
                  maxLength={250}
                />
              </div>

              <div className="food-form-row">

                <div className="food-form-group">
                  <label htmlFor="food-category-demand">
                    Daily Demand (kg)
                  </label>

                  <input
                    id="food-category-demand"
                    type="number"
                    name="demand"
                    placeholder="e.g. 20"
                    min="0"
                    step="0.5"
                    value={formData.demand}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="food-form-group">
                  <label htmlFor="food-category-priority">
                    Priority
                  </label>

                  <select
                    id="food-category-priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>

              </div>

              <div className="food-form-group">
                <label htmlFor="food-category-status">
                  Requirement Status
                </label>

                <select
                  id="food-category-status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="food-category-modal-actions">
                <button
                  type="button"
                  className="food-cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="food-save-button"
                >
                  {editingCategory ? 'Save Changes' : 'Add Category'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default FoodRequirements
