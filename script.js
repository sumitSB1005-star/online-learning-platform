function login(){

  const username =
  document.getElementById("username").value;

  const password =
  document.getElementById("password").value;

  if(username && password){

    localStorage.setItem("loggedInUser", username);

    document.getElementById("loginSection")
    .classList.remove("active");

    document.getElementById("home")
    .classList.add("active");

    alert("Login Successful!");
  }
  else{
    alert("Enter Username & Password");
  }
}

function logout(){

  localStorage.removeItem("loggedInUser");

  document.getElementById("home")
  .classList.remove("active");

  document.getElementById("loginSection")
  .classList.add("active");
}

let courses = [];

async function fetchCourses() {

  try {

    const response = await fetch(
      "http://localhost:8081/courses"
    );

    courses = await response.json();

    courses = courses.map(course => ({
      ...course,
      duration: course.duration || "8 Weeks",
      description: course.description || "Course Description",
      lessons: course.lessons || [
        "Introduction",
        "Basics",
        "Project",
        "Final Review"
      ]
    }));

    displayCourses();

  } catch (error) {

    console.log(error);

    alert("Backend connection failed");
  }
}

function showSection(sectionId){

  document.querySelectorAll("section").forEach(section=>{
    section.classList.remove("active");
  });

  document.getElementById(sectionId).classList.add("active");

  if(sectionId === "myCourses"){
    displayMyCourses();
  }
}

function displayCourses(filteredCourses = courses){

  const container = document.getElementById("courseContainer");

  container.innerHTML = "";

  filteredCourses.forEach(course=>{

    container.innerHTML += `
      <div class="course-card">
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <p><strong>Duration:</strong> ${course.duration}</p>

        <button onclick="enrollCourse(${course.id})">
          Enroll
        </button>
      </div>
    `;
  });
}

function enrollCourse(id){

  let enrolled =
  JSON.parse(localStorage.getItem("enrolledCourses")) || [];

  if(!enrolled.find(course=>course.id === id)){

    const course = courses.find(c=>c.id === id);

    course.progress = 0;
    course.completedLessons = [];

    enrolled.push(course);

    localStorage.setItem(
      "enrolledCourses",
      JSON.stringify(enrolled)
    );

    alert("Course Enrolled Successfully!");
  }
  else{
    alert("Already Enrolled!");
  }
}

function displayMyCourses(){

  const container =
  document.getElementById("myCourseContainer");

  let enrolled =
  JSON.parse(localStorage.getItem("enrolledCourses")) || [];

  container.innerHTML = "";

  if(enrolled.length === 0){
    container.innerHTML = "<h3>No enrolled courses</h3>";
    return;
  }

  enrolled.forEach(course=>{

    let lessonsHTML = "";

    course.lessons.forEach((lesson,index)=>{

      const checked =
      course.completedLessons.includes(index)
      ? "checked" : "";

      lessonsHTML += `
        <div class="lesson">
          <input
            type="checkbox"
            ${checked}
            onchange="toggleLesson(${course.id},${index})"
          >
          ${lesson}
        </div>
      `;
    });

    container.innerHTML += `
      <div class="course-card">

        <h3>${course.title}</h3>

        <div class="progress-container">

          <div class="progress-bar"
            style="width:${course.progress}%">

            ${course.progress}%

          </div>
        </div>

        <div class="video-section">

          ${course.title === "Java Full Stack" ? `

            <iframe width="350" height="220"
            src="https://www.youtube.com/embed/fmX84zu-5gs"
            title="Java Full Stack"
            frameborder="0"
            allowfullscreen>
            </iframe>

          ` : ""}

          ${course.title === "Python Basics" ? `

            <iframe width="350" height="220"
            src="https://www.youtube.com/embed/vLqTf2b6GZw"
            title="Python Basics"
            frameborder="0"
            allowfullscreen>
            </iframe>

          ` : ""}

          ${course.title === "Web Development" ? `

            <iframe width="350" height="220"
            src="https://www.youtube.com/embed/Q33KBiDriJY"
            title="Web Development"
            frameborder="0"
            allowfullscreen>
            </iframe>

          ` : ""}

        </div>

        ${lessonsHTML}

      </div>
    `;
  });
}

function toggleLesson(courseId,lessonIndex){

  let enrolled =
  JSON.parse(localStorage.getItem("enrolledCourses")) || [];

  enrolled = enrolled.map(course=>{

    if(course.id === courseId){

      if(course.completedLessons.includes(lessonIndex)){

        course.completedLessons =
        course.completedLessons.filter(
          l=>l !== lessonIndex
        );
      }
      else{
        course.completedLessons.push(lessonIndex);
      }

      course.progress = Math.floor(
        (course.completedLessons.length /
        course.lessons.length) * 100
      );

      if(course.progress === 100){
        showCertificate();
      }
    }

    return course;
  });

  localStorage.setItem(
    "enrolledCourses",
    JSON.stringify(enrolled)
  );

  displayMyCourses();
}

function showCertificate(){

  document.getElementById("certificateModal")
  .style.display = "flex";
}

function closeModal(){

  document.getElementById("certificateModal")
  .style.display = "none";
}

function searchCourses(){

  const search =
  document.getElementById("searchInput")
  .value.toLowerCase();

  const filteredCourses =
  courses.filter(course=>
    course.title.toLowerCase().includes(search)
  );

  displayCourses(filteredCourses);
}

const user =
localStorage.getItem("loggedInUser");

if(user){

  document.getElementById("loginSection")
  .classList.remove("active");

  document.getElementById("home")
  .classList.add("active");
}

fetchCourses();
function addCourse(){

  const title =
  document.getElementById("courseTitle").value;

  const duration =
  document.getElementById("courseDuration").value;

  const description =
  document.getElementById("courseDescription").value;

  if(title && duration && description){

    const newCourse = {

      id: courses.length + 1,

      title: title,

      duration: duration,

      description: description,

      lessons: [
        "Introduction",
        "Basics",
        "Final Project"
      ]
    };

    courses.push(newCourse);

    displayCourses();

    alert("Course Added Successfully!");

    document.getElementById("courseTitle").value = "";
    document.getElementById("courseDuration").value = "";
    document.getElementById("courseDescription").value = "";
  }
  else{
    alert("Please Fill All Fields");
  }
}