import './App.css'
import CourseCard from './components/CourseCard'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'


function App() {
  const HTMLCourse = {
    title: "HTML",
    lessons: 30,
    price: 15
  }
  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <CourseCard course={HTMLCourse} />

        </div>
      </main>
      <Footer />
    </>
  )
}

export default App;