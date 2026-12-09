import "./course-card.css";

function CourseCard(props){
return(
    <div className="course-card">
        <p>course name is {props.title}</p>
        <p>lessons: {props.lessons}</p>
        <p>price: ${props.price}</p>
    </div>
)
}
export default CourseCard;