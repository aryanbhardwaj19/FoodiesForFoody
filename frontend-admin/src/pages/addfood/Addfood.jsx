import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import { addFood } from '../../services/Foodservice';
import { toast } from 'react-toastify';  // Import toast from React Toastify

function Addfood() {
  const [image, setImage] = useState(false);

  const [data, setData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'nonveg'
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleImageClick = () => {
    document.getElementById('image').click();
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!image) {
      toast.error("Please select an image");  // Show error toast
      return;
    }

    try {
      const response = await addFood(data, image);
      if (response.status === 200 || response.status === 201) {
        toast.success('Food added successfully!');  // Success toast
        setData({ name: '', description: '', category: 'nonveg', price: '' });
        setImage(false);  // Clear the image
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error(error?.response?.data?.message || "Failed to add food item");  // Error toast
    }
  };

  return (
    <div className="animate-slide-up">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Add Food Item</h1>
        <p className="page-subtitle">Add a new item to your food menu</p>
      </div>

      {/* Form Card */}
      <div className="card-modern" style={{ maxWidth: '640px' }}>
        <div className="card-modern-body">
          <form onSubmit={onSubmitHandler}>
            {/* Image Upload */}
            <div className="form-group-modern">
              <label className="form-label-modern">Image</label>
              <div
                className={`image-upload-area ${image ? 'has-image' : ''}`}
                onClick={handleImageClick}
              >
                {image ? (
                  <img
                    src={URL.createObjectURL(image)}
                    alt="Preview"
                  />
                ) : (
                  <>
                    <div className="image-upload-icon">
                      <i className="bi bi-cloud-arrow-up"></i>
                    </div>
                    <div className="image-upload-text">
                      <strong>Click to upload</strong> a food image
                    </div>
                    <div className="image-upload-hint">
                      PNG, JPG or WEBP (max 5MB)
                    </div>
                  </>
                )}
              </div>
              <input
                type="file"
                className="form-control"
                id="image"
                name="image"
                required
                hidden
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
            </div>

            {/* Name */}
            <div className="form-group-modern floating-field">
              <input
                type="text"
                className="form-input-modern floating-input"
                id="name"
                required
                name="name"
                placeholder=" "
                value={data.name}
                onChange={onChangeHandler}
              />
              <label htmlFor="name">Name</label>
            </div>

            {/* Description */}
            <div className="form-group-modern floating-field">
              <input
                type="text"
                className="form-input-modern floating-input"
                id="description"
                required
                name="description"
                placeholder=" "
                value={data.description}
                onChange={onChangeHandler}
              />
              <label htmlFor="description">Description</label>
            </div>

            {/* Category & Price row */}
            <div className="form-grid-two">
              {/* Category */}
              <div className="form-group-modern floating-field">
                <select
                  className="form-input-modern floating-input form-select-modern"
                  id="category"
                  required
                  name="category"
                  value={data.category}
                  onChange={onChangeHandler}
                >
                  <option value="nonveg">Non Veg</option>
                  <option value="veg">Veg</option>
                  <option value="fish">Fish</option>
                  <option value="snacks">Snacks</option>
                  <option value="refreshments">Refreshments</option>
                </select>
                <label htmlFor="category">Category</label>
              </div>

              {/* Price */}
              <div className="form-group-modern floating-field">
                <input
                  type="number"
                  className="form-input-modern floating-input"
                  id="price"
                  required
                  name="price"
                  placeholder=" "
                  value={data.price}
                  onChange={onChangeHandler}
                />
                <label htmlFor="price">Price ($)</label>
              </div>
            </div>

            {/* Actions */}
            <div className="form-actions">
              <button type="submit" className="btn-modern btn-primary-modern">
                <i className="bi bi-plus-lg"></i>
                Add Item
              </button>
              <button
                type="button"
                className="btn-modern btn-secondary-modern"
                onClick={() => {
                  setData({ name: '', description: '', category: 'nonveg', price: '' });
                  setImage(false);
                }}
              >
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Addfood;
