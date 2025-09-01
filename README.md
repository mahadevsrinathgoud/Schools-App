# 🏫 Schools App  

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)  
![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)  
![React Hook Form](https://img.shields.io/badge/React%20Hook%20Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)  
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)  


A full-stack **Next.js + MySQL** web application to manage and display school information.  
This project was built as part of a **Web Development Assignment**, focusing on data handling, responsive UI, and modern frontend practices.  

🔗 **GitHub Repository:** [Schools-App](https://github.com/mahadevsrinathgoud/Schools-App)  
🔗 **Live Demo:** *(Add your Vercel/Netlify deployment link here)*  

---

## 📌 Features  

### ➕ Add School  
- Responsive form (`addSchool.jsx`) built with **React Hook Form**  
- Input validation (email, required fields, etc.)  
- Upload and store school images inside the `schoolImages` directory  
- Save school details in a **MySQL database**  

### 📋 View Schools  
- Responsive listing page (`showSchools.jsx`) to display schools  
- Grid layout similar to an **e-commerce product page**  
- Displays: **School Name, Address, City, and Image**  
- Works seamlessly on **mobile and desktop**  

---

## 🛠️ Tech Stack  

- **Frontend:** Next.js (React Framework)  
- **Forms & Validation:** React Hook Form  
- **Database:** MySQL  
- **Styling:** CSS / TailwindCSS (based on your setup)  
- **Hosting:** Vercel / Netlify  

---

## 🧱 Architecture

- **Next.js pages** for routes (`/addSchool`, `/showSchools`)
- **API Routes** (e.g., `/api/schools`) for server-side DB operations
- **DB Utility** (`utils/db.js` or `lib/db.js`) for MySQL connection pool
- **Image Uploads** saved to `public/schoolImages` (path stored in DB)


---


## 🔐 Environment vairables
- Create .env.local in the project root:
```bash
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=schools_db

# Optional: if you use a non-default port or connection string
DB_PORT=3306

```

## 🚀 Getting Started  

### Clone & Install 
```bash
git clone https://github.com/mahadevsrinathgoud/Schools-App.git
cd Schools-App
npm install

```
### Run Dev Server
```bash
npm run dev

```



