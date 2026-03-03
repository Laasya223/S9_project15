import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
  <div className="admin-container py-5">
    <div className="container">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-white fw-bold">Admin Dashboard</h2>
        <button className="btn btn-danger px-4" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="row g-4 justify-content-center">
        {products.map(product => (
          <div className="col-lg-4 col-md-6" key={product.id}>
            <div className="card product-card">

              <div className="image-wrapper">
                <img
                  src={product.image}
                  alt={product.title}
                />
              </div>

              <div className="card-body text-center">
                <h6 className="card-title">
                  {product.title}
                </h6>

                <p className="price mt-2">
                  ₹ {product.price}
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  </div>
);
}

export default AdminDashboard;