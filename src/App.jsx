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
          <CourseCard course={HTMLCourse} >
          <a href="https://www.google.com" target="_blank">Go to Google</a>
          </CourseCard>
          <CourseCard course={{title: "CSS",  price: 12, challenges: "No"}} />
          <CourseCard course={{title: "JavaScript", lessons: 50, price: 20, challenges: "Yes", isSpecial: true}}>
          </CourseCard>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App;