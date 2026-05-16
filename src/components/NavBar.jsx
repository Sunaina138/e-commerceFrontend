import axios from "axios";
import { useState } from "react";

const NavBar = ({ setCategory }) => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState();

  const getItems = async () => {
    const response = await axios.get("http://localhost:8080/cart/get");

    setCartItems(response.data);

    const total = response.data.reduce((sum, item) => sum + item.price, 0);
    setTotalPrice(total);
  };

  const removeItem = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/cart/delete/${id}`);

      getItems();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container-fluid">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark ">
        <span className="navbar-brand p-3 " onClick={() => setCategory("all")}>
          MyShop
        </span>
        <div>
          <button
            className="btn btn-outline-primary p-2 m-2 "
            onClick={() => setCategory("all")}
          >
            All
          </button>
          <button
            className="btn btn-outline-primary p-2 m-2 "
            onClick={() => setCategory("women's clothing")}
          >
            Women's
          </button>
          <button
            className="btn btn-outline-primary p-2 m-2"
            onClick={() => setCategory("men's clothing")}
          >
            Men's
          </button>
          <button
            className="btn btn-outline-primary p-2 m-2"
            onClick={() => setCategory("jewelery")}
          >
            jewelery
          </button>
          <button
            className="btn btn-outline-primary p-2 m-2"
            onClick={() => setCategory("electronics")}
          >
            Electronics
          </button>
        </div>
        <div className="ms-auto p-2">
          <div>
            <button
              className="btn btn-danger"
              data-bs-toggle="modal"
              data-bs-target="#showCart"
              onClick={() => getItems()}
            >
              <span className="bi bi-cart p-2"></span>Cart
            </button>
            <span className="badge rounded-pill bg-warning text-dark position-absolute translate-middle">
              {" "}
              {cartItems.length}
            </span>
          </div>
        </div>
      </nav>

      <div className="modal fade" id="showCart">
        <div className="modal-dialog modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Cart Items</h3>

              <button
                data-bs-dismiss="modal"
                className="btn btn-close"
              ></button>
            </div>
            <div className="modal-body">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div key={item.id}>
                    <img src={item.image} width="50px" height="50px" />
                    <h5 className="fw-bolder">{item.pName}</h5>
                    <h6 className="text-primary fw-bold">${item.price}</h6>

                    <button className="btn btn-success m-4">Buy</button>
                    <button
                      className="btn btn-danger"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                    <hr />
                  </div>
                ))
              ) : (
                <h4>No Items In the Cart</h4>
              )}
              <hr />
              <div className="p-3 m-2 bg-warning w-50 text-center rounded-5 ">
                <span className="  fw-bolder h3 ">
                  Total Price:
                  <span className="h4 text-danger fw-bolder">
                    ${totalPrice}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
