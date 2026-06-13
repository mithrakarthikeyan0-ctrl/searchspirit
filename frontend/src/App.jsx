import { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const cartRef = useRef(null);

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("booknest-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [orders, setOrders] = useState([]);
  <div className="categories">
  <button onClick={() => setCategory("All")}>
    All
  </button>

  <button onClick={() => setCategory("Programming")}>
    Programming
  </button>

  <button onClick={() => setCategory("AI")}>
    AI
  </button>

  <button onClick={() => setCategory("Finance")}>
    Finance
  </button>

  <button onClick={() => setCategory("Business")}>
    Business
  </button>

  <button onClick={() => setCategory("History")}>
    History
  </button>

  <button onClick={() => setCategory("Self Help")}>
    Self Help
  </button>

  <button onClick={() => setCategory("Fiction")}>
    Fiction
  </button>
</div>

  const fetchBooks = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/books"
      );

      setBooks(response.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/orders"
      );

      setOrders(response.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchOrders();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "booknest-cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  const featuredBooks = books.filter((book) =>
    [
      "Atomic Habits",
      "Deep Work",
      "Sapiens",
      "Clean Code",
    ].includes(book.title)
  );

  const addToCart = (book) => {
  setCart([...cart, book]);

  setTimeout(() => {
    console.log(cartRef.current);

    cartRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 300);
};


  const removeFromCart = (indexToRemove) => {
    setCart(
      cart.filter(
        (_, index) => index !== indexToRemove
      )
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      for (const item of cart) {
        await axios.post(
          "http://127.0.0.1:8000/orders",
          {
            book_title: item.title,
            price: item.price,
          }
        );
      }

      alert(
        `Order placed successfully!\nTotal Amount: ₹${total.toFixed(
          2
        )}`
      );

      setCart([]);

      localStorage.removeItem(
        "booknest-cart"
      );

      await fetchOrders();
    } catch (error) {
      console.error(error);
      alert("Failed to place order.");
    }
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      book.author
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Search Spirit</h1>

      <p className="subtitle">
        A Curated Collection of Timeless Books
      </p>
      <p className="quote">
        Discover Books. Explore Ideas. Feed Your Spirit.
      </p>

      <div className="featured-section">
        <h2 className="featured-title">
          Intruging Choices
        </h2>

        <div className="featured-grid">
          {featuredBooks.map((book) => (
            <div
              key={book.id}
              className="featured-card"
            >
              <img
                src={`/covers/${book.image}`}
                alt={book.title}
                className="featured-cover"
                onError={(e) => {
                  e.target.style.display =
                    "none";
                }}
              />

              <h3>{book.title}</h3>

              <p>{book.author}</p>

              <button
                onClick={() =>
                  addToCart(book)
                }
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="cart-banner">
        🛒 Cart Items: {cart.length}
      </div>

      <input
        type="text"
        placeholder="Search by title or author..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="search"
      />
      <div
       ref={cartRef}
        className="cart-section">
        <h2>Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div
                key={index}
                className="cart-item"
              >
                <span>
                  {item.title} — ₹
                  {item.price}
                </span>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeFromCart(index)
                  }
                >
                  Remove
                </button>
              </div>
            ))}

            <h3>
              Total: ₹
              {total.toFixed(2)}
            </h3>

            <button
              className="checkout-btn"
              onClick={placeOrder}
            >
              Confirm Order
            </button>
          </>
        )}
      </div>

      <div className="cart-section">
        <h2>Order History</h2>

        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="cart-item"
            >
              <span>
                {order.book_title} — ₹
                {order.price}
              </span>
            </div>
          ))
        )}
      </div>

      <div className="book-grid">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="card"
          >
            <img
              src={`/covers/${book.image}`}
              alt={book.title}
              className="book-cover"
              onError={(e) => {
                e.target.style.display =
                  "none";
              }}
            />

            <h2>{book.title}</h2>

            <p>
              <strong>Author:</strong>{" "}
              {book.author}
            </p>

            <p>{book.description}</p>

            <h3>₹{book.price}</h3>

            <button
              onClick={() =>
                addToCart(book)
              }
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;