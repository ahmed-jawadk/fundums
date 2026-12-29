import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";

function App() {

  // const specialCourses = courses.filter((course) => course.isSpecial === true);
  // console.log(specialCourses);

  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          {courses.filter((course) => course.isSpecial === true).map((course) => {
            return <CourseCard key={course.id} course={course} />;
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
