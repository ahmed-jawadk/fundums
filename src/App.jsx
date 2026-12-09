import './App.css'
import CourseCard from './components/CourseCard'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'


function App() {

  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <CourseCard title="HTML" lessons={30} price={15} />
          <CourseCard title="CSS" lessons={60} price={35} />
          <CourseCard title="JS" lessons={80} price={50} />
          <CourseCard title="Reactjs" lessons={70} price={40} />
          <CourseCard title="Git" lessons={20} price={15} />
          <CourseCard title="Github" lessons={25} price={20} />
          <CourseCard title="TypeScript" lessons={40} price={30} />
          <CourseCard title="Gulpjs" lessons={20} price={15} />
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App;