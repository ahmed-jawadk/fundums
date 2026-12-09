import "./course-card.css";

function CourseCard(title, lessons, price){
return(
    <div className="course-card">
        <p>course name is {title}</p>
        <p>lessons: {lessons}</p>
        <p>price: ${price}</p>
    </div>
)
}
export default CourseCard;