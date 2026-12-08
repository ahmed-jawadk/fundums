import './App.css'
import CourseCard from './components/CourseCard'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'


function App() {

  return (
    <>
      <Header />
      <CourseCard
        title="react"
        lessons={60}
        price={100}
      />
      <CourseCard title="VUE"
        lessons={50}
        price={80}
      />
      <CourseCard title="CSS"
        lessons={40}
        price={60}
      />
      <CourseCard title="HTML"
        lessons={30}
        price={50}
      />
      <Footer />
    </>
  )
}

export default App;