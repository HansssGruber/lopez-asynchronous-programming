class Student {
  constructor(id, name, age, course) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.course = course;
  }

  introduce() {
    return `Hi, my name is ${this.name}, I am ${this.age} years old, and I am enrolled in ${this.course}.`;
  }
}

class Instructor {
  constructor(id, name, subject) {
    this.id = id;
    this.name = name;
    this.subject = subject;
  }

  teach() {
    return `I am ${this.name} and I teach ${this.subject}.`;
  }
}

function fetchDataWithPromises() {
  return fetch("data/students.json")
    .then(response => response.json())
    .then(data => {
      console.log("Promise Version:", data);
      return data;
    })
    .catch(err => console.error("Error fetching data:", err));
}

async function fetchDataWithAsyncAwait() {
  try {
    const response = await fetch("data/students.json");
    const data = await response.json();
    console.log("Async/Await Version:", data);
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

async function displayData() {
  const data = await fetchDataWithAsyncAwait();

  const students = data.students.map(
    s => new Student(s.id, s.name, s.age, s.course)
  );
  const instructors = data.instructors.map(
    i => new Instructor(i.id, i.name, i.subject)
  );

  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = `
    <h2>Students:</h2>
    <ul>
      ${students.map(s => 
        `<li>${s.name} (${s.age}) - ${s.course} ${s.age > 21 ? '<span class="highlight">*</span>' : ''}</li>`
      ).join("")}
    </ul>

    <h2>Courses:</h2>
    <ul>
      ${data.courses.map(c => `<li>${c.title}: ${c.description}</li>`).join("")}
    </ul>

    <h2>Instructors:</h2>
    <ul>
      ${instructors.map(i => `<li>${i.name} - ${i.subject}</li>`).join("")}
    </ul>

    <h2>Relationships:</h2>
    <h3>Students → Course → Description</h3>
    <ul>
      ${students.map(s => {
        const course = data.courses.find(c => c.title === s.course);
        return `<li>${s.name} → ${s.course} → ${course.description}</li>`;
      }).join("")}
    </ul>

    <h3>Courses → Instructor</h3>
    <ul>
      ${data.courses.map(c => {
        let instructor = "Unknown";
        if (c.title === "Computer Science") instructor = "John Rey Silverio";
        if (c.title === "Data Science") instructor = "Maria Santos";
        if (c.title === "Cybersecurity") instructor = "Carlos Dela Cruz";
        return `<li>${c.title} → Taught by ${instructor}</li>`;
      }).join("")}
    </ul>
  `;
}

fetchDataWithPromises();
displayData();
