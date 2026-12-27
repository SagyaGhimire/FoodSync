
import { useMemo, useState } from 'react'
import './CapacityManagement.css'

const initialCapacities = [
  {
    id: 1,
    category: 'Cooked Meals',
    maxCapacity: 35,
    committed: 18,
    unit: 'kg',
    status: 'Accepting Donations',
    notes: 'Cold storage and collection window available.',
  },
  {
    id: 2,
    category: 'Vegetables',
    maxCapacity: 20,
    committed: 12,
    unit: 'kg',
    status: 'Accepting Donations',
    notes: 'Fresh vegetables can be received daily.',
  },
  {
    id: 3,
    category: 'Bakery Items',
    maxCapacity: 15,
    committed: 5,
    unit: 'kg',
    status: 'Accepting Donations',
    notes: 'Dry storage available.',
  },
  {
    id: 4,
    category: 'Fruits',
    maxCapacity: 12,
    committed: 3,
    unit: 'kg',
    status: 'Accepting Donations',
    notes: 'Fresh fruits preferred.',
  },
  {
    id: 5,
    category: 'Packaged Food',
    maxCapacity: 8,
    committed: 0,
    unit: 'kg',
    status: 'Accepting Donations',
    notes: 'Only sealed and unopened packages.',
  },
]

const emptyForm = {
  categoryId: '1',
  maxCapacity: '35',
  unit: 'kg',
  status: 'Accepting Donations',
  notes: 'Cold storage and collection window available.',
}

function CapacityManagement() {
  const [capacities, setCapacities] = useState(initialCapacities)
  const [selectedCategoryId, setSelectedCategoryId] = useState('1')
  const [formData, setFormData] = useState(emptyForm)
  const [message, setMessage] = useState('')

  const totals = useMemo(() => {
    const totalCapacity = capacities.reduce(
      (total, item) => total + item.maxCapacity,
      0
    )

    const occupiedCapacity = capacities.reduce(
      (total, item) => total + item.committed,
      0
    )

    return {
      totalCapacity,
      occupiedCapacity,
      availableCapacity: totalCapacity - occupiedCapacity,
      activeDonations: capacities.filter(
        (item) => item.status === 'Accepting Donations'
      ).length,
      utilisation:
        totalCapacity > 0
          ? (occupiedCapacity / totalCapacity) * 100
          : 0,
    }
  }, [capacities])

  const selectedCategory = capacities.find(
    (item) => item.id === Number(selectedCategoryId)
  )

  const handleCategoryChange = (event) => {
    const categoryId = event.target.value
    const category = capacities.find(
      (item) => item.id === Number(categoryId)
    )

    setSelectedCategoryId(categoryId)
    setMessage('')

    if (category) {
      setFormData({
        categoryId,
        maxCapacity: String(category.maxCapacity),
        unit: category.unit,
        status: category.status,
        notes: category.notes,
      })
    }
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setMessage('')
  }

  const handleSave = (event) => {
    event.preventDefault()

    const newMaxCapacity = Number(formData.maxCapacity)

    if (!Number.isFinite(newMaxCapacity) || newMaxCapacity < 0) {
      setMessage('Please enter a valid capacity.')
      return
    }

    const category = capacities.find(
      (item) => item.id === Number(formData.categoryId)
    )

    if (!category) {
      setMessage('Please select a food category.')
      return
    }

    if (newMaxCapacity < category.committed) {
      setMessage(
        `Maximum capacity cannot be less than the committed quantity (${category.committed} ${category.unit}).`
      )
      return
    }

    setCapacities((previous) =>
      previous.map((item) =>
        item.id === category.id
          ? {
              ...item,
              maxCapacity: newMaxCapacity,
              unit: formData.unit,
              status: formData.status,
              notes: formData.notes,
            }
          : item
      )
    )

    setMessage('Capacity updated successfully.')
  }

  const handleCancel = () => {
    if (selectedCategory) {
      setFormData({
        categoryId: String(selectedCategory.id),
        maxCapacity: String(selectedCategory.maxCapacity),
        unit: selectedCategory.unit,
        status: selectedCategory.status,
        notes: selectedCategory.notes,
      })
    }

    setMessage('')
  }

  const occupiedPercentage =
    totals.totalCapacity > 0
      ? (totals.occupiedCapacity / totals.totalCapacity) * 100
      : 0

  const availablePercentage = 100 - occupiedPercentage

  return (
    <div className="capacity-management-page">

      <div className="capacity-page-header">
        <div>
          <div className="capacity-breadcrumb">
            <span>Aashish Foundation</span>
            <span>/</span>
            <strong>Capacity Management</strong>
          </div>

          <h1>Capacity Management</h1>
        </div>
      </div>

      <main className="capacity-page-content">

        <p className="capacity-page-intro">
          Manage how much surplus food Aashish Foundation can receive.
          FoodSync uses remaining capacity when recommending recipient
          organisations to restaurants.
        </p>

        <section className="capacity-summary-grid">

          <div className="capacity-summary-card">
            <span>Total Receiving Capacity</span>
            <strong>{totals.totalCapacity.toFixed(1)} kg</strong>
          </div>

          <div className="capacity-summary-card">
            <span>Currently Occupied</span>
            <strong className="occupied-value">
              {totals.occupiedCapacity.toFixed(1)} kg
            </strong>
          </div>

          <div className="capacity-summary-card">
            <span>Available Capacity</span>
            <strong className="available-value">
              {totals.availableCapacity.toFixed(1)} kg
            </strong>
          </div>

          <div className="capacity-summary-card">
            <span>Accepted Donations</span>
            <strong className="accepted-value">
              {totals.activeDonations} active
            </strong>
          </div>

        </section>

        <section className="capacity-utilisation-card">

          <div className="capacity-utilisation-heading">
            <div>
              <h2>Overall Daily Capacity Utilisation</h2>
              <p>
                {totals.availableCapacity.toFixed(1)} kg remaining
                available across active storage
              </p>
            </div>

            <strong>
              {Math.round(availablePercentage)}% Available (Sage)
            </strong>
          </div>

          <div
            className="capacity-progress-bar"
            role="progressbar"
            aria-label="Capacity utilisation"
            aria-valuenow={Math.round(occupiedPercentage)}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className="capacity-progress-occupied"
              style={{ width: `${occupiedPercentage}%` }}
            />

            <div
              className="capacity-progress-available"
              style={{ width: `${availablePercentage}%` }}
            />
          </div>

          <div className="capacity-legend">
            <span>
              <i className="occupied-dot" />
              Occupied / Committed ({totals.occupiedCapacity.toFixed(1)} kg)
            </span>

            <span>
              <i className="available-dot" />
              Available Capacity ({totals.availableCapacity.toFixed(1)} kg)
            </span>
          </div>

        </section>

        <section className="capacity-main-grid">

          <div className="capacity-category-card">

            <div className="capacity-section-heading">
              <h2>Capacity by Food Category</h2>
            </div>

            <div className="capacity-table-wrapper">
              <table className="capacity-table">

                <thead>
                  <tr>
                    <th>Food Category</th>
                    <th>Max Capacity</th>
                    <th>Committed</th>
                    <th>Remaining</th>
                    <th>Unit</th>
                  </tr>
                </thead>

                <tbody>
                  {capacities.map((item) => (
                    <tr
                      key={item.id}
                      className={
                        selectedCategoryId === String(item.id)
                          ? 'capacity-selected-row'
                          : ''
                      }
                    >
                      <td>{item.category}</td>
                      <td>{item.maxCapacity.toFixed(1)}</td>
                      <td>{item.committed.toFixed(1)}</td>
                      <td className="capacity-remaining">
                        {(item.maxCapacity - item.committed).toFixed(1)}
                      </td>
                      <td>{item.unit}</td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>

          <div className="capacity-update-card">

            <div className="capacity-section-heading">
              <h2>Update Capacity</h2>
            </div>

            <form onSubmit={handleSave}>

              <div className="capacity-form-group">
                <label htmlFor="capacity-category">
                  Food Category
                </label>

                <select
                  id="capacity-category"
                  value={selectedCategoryId}
                  onChange={handleCategoryChange}
                >
                  {capacities.map((item) => (
                    <option key={item.id} value={String(item.id)}>
                      {item.category} ({item.committed.toFixed(1)} {item.unit} committed)
                    </option>
                  ))}
                </select>
              </div>

              <div className="capacity-form-row">

                <div className="capacity-form-group">
                  <label htmlFor="capacity-maximum">
                    Maximum Capacity
                  </label>

                  <input
                    id="capacity-maximum"
                    type="number"
                    name="maxCapacity"
                    min="0"
                    step="0.5"
                    value={formData.maxCapacity}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="capacity-form-group">
                  <label htmlFor="capacity-unit">Unit</label>

                 <select
  id="capacity-unit"
  name="unit"
  value={formData.unit}
  onChange={handleInputChange}
>
                    <option value="kg">kg</option>
                    <option value="g">g</option>
                    <option value="litres">Litres</option>
                    <option value="items">Items</option>
                  </select>
                </div>

              </div>

              <div className="capacity-form-group">
                <label htmlFor="capacity-status">
                  Availability Status
                </label>

                <select
                  id="capacity-status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option>Accepting Donations</option>
                  <option>Limited Availability</option>
                  <option>Paused</option>
                </select>
              </div>

              <div className="capacity-form-group">
                <label htmlFor="capacity-notes">
                  Additional Notes
                </label>

                <textarea
                  id="capacity-notes"
                  name="notes"
                  rows="2"
                  placeholder="Cold storage or collection window notes..."
                  value={formData.notes}
                  onChange={handleInputChange}
                  maxLength={250}
                />
              </div>

              {message && (
                <p
                  className={`capacity-form-message ${
                    message.includes('successfully') ? 'success' : 'error'
                  }`}
                  role="status"
                >
                  {message}
                </p>
              )}

              <div className="capacity-form-actions">

                <button
                  type="button"
                  className="capacity-cancel-button"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="capacity-save-button"
                >
                  Save Changes
                </button>

              </div>

            </form>

          </div>

        </section>

      </main>
    </div>
  )
}

export default CapacityManagement
