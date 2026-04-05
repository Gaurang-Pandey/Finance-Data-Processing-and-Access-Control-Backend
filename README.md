# Finance Dashboard Backend

This is a backend project for a finance dashboard system.  
It allows users to manage financial records like income and expenses, and also provides summary data for a dashboard.

I built this project to practice backend development concepts like authentication, role-based access, and API design.

---

## 🚀 Features

- User authentication using JWT  
- Role-based access control (viewer, analyst, admin)  
- Create, update, delete financial records  
- Filter records by date, category, type, etc.  
- Dashboard APIs (total income, expenses, trends)  
- Input validation using express-validator  
- Global error handling  

---

## 🛠️ Tech Stack

- Node.js  
- Express.js  
- MongoDB (Mongoose)  
- JWT (Authentication)  

---

## ⚙️ Setup Instructions

1. Clone the repository

```
git clone <your-repo-link>  
cd <project-folder>
```

2. Install dependencies

```
npm install
```

3. Create a `.env` file in root

```
PORT=5000  
MONGO_URI=your_mongodb_uri  
JWT_SECRET=your_secret  
JWT_EXPIRES_IN=7d  
```

4. Run the server

```
npm run dev
```

---

## 🌱 Seed Data (Optional)

To generate sample users and financial records:

node src/utils/seeder.js

This will create:
- Admin user  
- Analyst user  
- Viewer user  
- Sample financial records  

---

## 🔐 Roles

- Viewer → Can only view data  
- Analyst → Can view records and dashboard  
- Admin → Full access (manage users + records)  

---

## 📊 Example APIs

POST /api/auth/register  
POST /api/auth/login  
GET /api/records  
POST /api/records  
GET /api/dashboard/summary  

---

## ⚠️ Assumptions

- Each financial record belongs to a single user  
- Only admins can manage users  
- Analysts and viewers have limited access based on role  
- Basic validation is implemented, but not all edge cases are covered  
- The system is designed for learning purposes and not production use  

---

## ⚖️ Trade-offs

- Kept the architecture simple instead of over-engineering  
- Did not implement advanced caching or optimization  
- Used basic aggregation for dashboard instead of highly optimized queries  
- No frontend included (backend focused project)  
- Limited testing due to time constraints  

---

## 📌 Notes

- Passwords are hashed using bcrypt  
- Protected routes require JWT token  
- Input validation is handled using middleware  

---

## 📎 Future Improvements

- Add frontend UI  
- Improve analytics and charts  
- Add tests  

---