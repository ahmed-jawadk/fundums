import "./course-card.css";

function CourseCard({course}){
    const {title, lessons, price} = course;
return(
    <div className="course-card">
        <p>course name is {title}</p>
        <p>lessons: {lessons}</p>
        <p>price: ${price}</p>
    </div>
)
}
export default CourseCard;