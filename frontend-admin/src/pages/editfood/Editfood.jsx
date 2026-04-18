import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { assets } from '../../assets/assets';
import { getFoodById, updateFood } from '../../services/Foodservice';
import { toast } from 'react-toastify';

function Editfood() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [existingImage, setExistingImage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [data, setData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'nonveg',
  });

  useEffect(() => {
    const fetchFood = async () => {
      try {
        setIsLoading(true);
        const food = await getFoodById(id);
        setData({
          name: food.name || '',
          description: food.description || '',
          price: food.price || '',
          category: food.category || 'nonveg',
        });
        setExistingImage(food.imageUrl || '');
      } catch (error) {
        console.error('Error loading food item', error);
        toast.error('Failed to load food item');
        navigate('/list', { replace: true });
      } finally {
        setIsLoading(false);
      }
    };

    fetchFood();
  }, [id, navigate]);

  const [previewImage, setPreviewImage] = useState(assets.upload_area);

  useEffect(() => {
    if (image) {
      const localUrl = URL.createObjectURL(image);
      setPreviewImage(localUrl);
      return () => URL.revokeObjectURL(localUrl);
    }

    setPreviewImage(existingImage || assets.upload_area);
    return undefined;
  }, [image, existingImage]);

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleImageClick = () => {
    document.getElementById('image').click();
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      setIsSubmitting(true);
      const response = await updateFood(id, data, image);
      if (response.status === 200) {
        toast.success('Food updated successfully');
        navigate('/list', { replace: true });
      }
    } catch (error) {
      console.error('Error updating food', error);
      toast.error('Failed to update food item');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="animate-slide-up">
        <div className="page-header">
          <h1 className="page-title">Edit Food Item</h1>
          <p className="page-subtitle">Loading food details...</p>
        </div>
        <div className="card-modern">
          <div className="card-modern-body">
            <div className="skeleton skeleton-line skeleton-line-lg"></div>
            <div className="skeleton skeleton-line" style={{ marginTop: '12px' }}></div>
            <div className="skeleton skeleton-line" style={{ marginTop: '12px' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-slide-up">
      <div className="page-header">
        <h1 className="page-title">Edit Food Item</h1>
        <p className="page-subtitle">Update item details and save your changes</p>
      </div>

      <div className="card-modern" style={{ maxWidth: '640px' }}>
        <div className="card-modern-body">
          <form onSubmit={onSubmitHandler}>
            <div className="form-group-modern">
              <label className="form-label-modern">Image</label>
              <div
                className={`image-upload-area ${image || existingImage ? 'has-image' : ''}`}
                onClick={handleImageClick}
              >
                <img src={previewImage} alt="Preview" />
              </div>
              <input
                type="file"
                className="form-control"
                id="image"
                name="image"
                hidden
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
            </div>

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

            <div className="form-grid-two">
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

            <div className="form-actions">
              <button type="submit" className="btn-modern btn-primary-modern" disabled={isSubmitting}>
                <i className="bi bi-check2"></i>
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                className="btn-modern btn-secondary-modern"
                onClick={() => navigate('/list')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Editfood;
