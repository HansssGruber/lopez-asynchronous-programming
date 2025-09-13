# ES6 Asynchronous Programming Project

This project demonstrates the use of **ES6 Classes**, **Asynchronous JavaScript** (`Promises`, `Async/Await`), and the **Fetch API** to work with real data from a JSON file.

---

## 📂 Project Structure

---

## 🚀 Features


### ✅ ES6 Classes
- **Student class**  
  - Properties: `id`, `name`, `age`, `course`  
  - Method: `introduce()` → returns a self-introduction.  
- **Instructor class**  
  - Properties: `id`, `name`, `subject`  
  - Method: `teach()` → returns a teaching statement.  


### ✅ Asynchronous JavaScript
- Fetches JSON data from `data/students.json`.  
- Implemented in **two styles**:
  - **Promises (`.then`)** → logs `"Promise Version"` with the data.  
  - **Async/Await** → logs `"Async/Await Version"` with the data.  


### ✅ Fetch API & Display Data
- Data is displayed dynamically in the browser:
  - **Students list** (with `*` highlight if age > 21).  
  - **Courses list** with their descriptions.  
  - **Instructors list** with subjects.  
  - **Relationships**:
    - Student → Course → Course Description.  
    - Course → Instructor. 