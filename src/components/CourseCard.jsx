function CourseCard(props){
    const course ={
        title: "React",
        lessons: 60,
        price: 100,
    };
return(
    <div>
        <p>course name is {props.title}</p>
        <p>lessons: {props.lessons}</p>
        <p>price: ${props.price}</p>
    </div>
)
}
export default CourseCard;