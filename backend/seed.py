from database import SessionLocal
from models import Book

db = SessionLocal()
db.query(Book).delete()
db.commit()

books = [
    Book(
        title="Atomic Habits",
        author="James Clear",
        price=499,
        description="Build better habits and break bad ones.",
        image="atomic.jpg",
        category="Self Help"
    ),
    Book(
        title="Deep Work",
        author="Cal Newport",
        price=599,
        description="Rules for focused success in a distracted world.",
        image="deepwork.jpg",
        category="Self Help"
    ),
    Book(
        title="The Psychology of Money",
        author="Morgan Housel",
        price=450,
        description="Timeless lessons on wealth, greed, and happiness.",
        image="money.jpg",
        category="Finance"
    ),
    Book(
        title="Rich Dad Poor Dad",
        author="Robert Kiyosaki",
        price=399,
        description="Financial education and wealth-building principles.",
        image="richdad.jpg",
        category="Finance"
    ),
    Book(
        title="Think and Grow Rich",
        author="Napoleon Hill",
        price=349,
        description="Classic success philosophy and mindset principles.",
        image="thinkgrow.jpg",
        category="Finance"
    ),
    Book(
        title="The Alchemist",
        author="Paulo Coelho",
        price=299,
        description="A magical story about destiny and dreams.",
        image="alchemist.jpg",
        category="Fiction"
    ),
    Book(
        title="Ikigai",
        author="Hector Garcia",
        price=450,
        description="Japanese secrets to a long and meaningful life.",
        image="ikigai.jpg",
        category="Self Help"
    ),
    Book(
        title="The Power of Habit",
        author="Charles Duhigg",
        price=499,
        description="Explore the science behind habits and change.",
        image="habit.jpg",
        category="Self Help"
    ),
    Book(
        title="Zero to One",
        author="Peter Thiel",
        price=550,
        description="How to build innovative companies and products.",
        image="zerotoone.jpg",
        category="Business"
    ),
    Book(
        title="The Lean Startup",
        author="Eric Ries",
        price=599,
        description="Build startups through continuous innovation.",
        image="leanstartup.jpg",
        category="Business"
    ),
    Book(
        title="Can't Hurt Me",
        author="David Goggins",
        price=650,
        description="Master your mind and overcome limitations.",
        image="goggins.jpg",
        category="Self Help"
    ),
    Book(
        title="The 7 Habits of Highly Effective People",
        author="Stephen Covey",
        price=599,
        description="Timeless principles for personal effectiveness.",
        image="7habits.jpg",
        category="Self Help"
    ),
    Book(
        title="Deep Learning",
        author="Ian Goodfellow",
        price=1299,
        description="Comprehensive introduction to deep learning.",
        image="deeplearning.jpg",
        category="AI"
    ),
    Book(
        title="Clean Code",
        author="Robert C. Martin",
        price=799,
        description="Guide to writing readable and maintainable software.",
        image="cleancode.jpg",
        category="Programming"
    ),
    Book(
        title="Design Patterns",
        author="Erich Gamma",
        price=999,
        description="Reusable object-oriented software design patterns.",
        image="designpatterns.jpg",
        category="Programming"
    ),
    Book(
        title="Introduction to Algorithms",
        author="Thomas H. Cormen",
        price=1499,
        description="The famous CLRS algorithms textbook.",
        image="clrs.jpg",
        category="Programming"
    ),
    Book(
        title="Python Crash Course",
        author="Eric Matthes",
        price=699,
        description="Hands-on introduction to Python programming.",
        image="pythoncrash.jpg",
        category="Programming"
    ),
    Book(
        title="Eloquent JavaScript",
        author="Marijn Haverbeke",
        price=649,
        description="Modern JavaScript programming guide.",
        image="eloquentjs.jpg",
        category="Programming"
    ),
    Book(
        title="Sapiens",
        author="Yuval Noah Harari",
        price=599,
        description="A brief history of humankind.",
        image="sapiens.jpg",
        category="History"
    ),
    Book(
        title="Homo Deus",
        author="Yuval Noah Harari",
        price=650,
        description="A look into the future of humanity.",
        image="homodeus.jpg",
        category="History"
    )
]

for book in books:
    db.add(book)

db.commit()
db.close()

print("✅ 20 books added successfully!")