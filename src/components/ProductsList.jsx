import axios from "axios";

const ProductsList = ({ products = [] }) => {
  const addToCart = async (product) => {
    const cartItem = {
      pName: product.title,
      price: product.price,
      image: product.image,
    };
    try {
      await axios.post("http://localhost:8080/cart/add", cartItem);
    } catch (error) {
      console.log(error);
    }
    alert(`${product.title} successfully added to cart`);
  };

  return (
    <div className="container-fluid p-4">
      <div className="row">
        {products.map((product) => (
          <div className="col-md-2 mb-3" key={product.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={product.image}
                className="card-img-top p-3"
                alt={product.title}
                style={{ height: "250px", objectFit: "contain" }}
              />

              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.title}</h5>
                <h6 className="text-primary fw-bold">${product.price}</h6>
                <div>
                  <span className="mb-3 bi bi-star-fill text-success p-1"></span>
                  <span className="fw-bold pe-3">{product.rating.rate}</span>
                  <span className="fw-medium">
                    ({product.rating.count} reviews)
                  </span>
                </div>

                <button
                  className="btn btn-dark mt-auto"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsList;
