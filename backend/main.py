from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from database import engine, Base, SessionLocal
from models import Book, Order

app = FastAPI()

# Create database tables
Base.metadata.create_all(bind=engine)

# CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
class OrderRequest(BaseModel):
    book_title: str
    price: float
@app.get("/")
def root():
    return {"message": "BookNest API Running"}
@app.get("/books")
def get_books():
    db = SessionLocal()
    try:
        books = db.query(Book).all()
        return books
    finally:
        db.close()
@app.post("/orders")
def create_order(order: OrderRequest):
    db = SessionLocal()
    try:
        new_order = Order(
            book_title=order.book_title,
            price=order.price
        )

        db.add(new_order)
        db.commit()

        return {
            "message": "Order saved successfully"
        }

    finally:
        db.close()
@app.get("/orders")
def get_orders():
    db = SessionLocal()
    try:
        orders = db.query(Order).all()
        return orders
    finally:
        db.close()