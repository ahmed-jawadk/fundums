function CourseCard(){
    const course ={
        title: "React",
        lessons: 60,
        duration: 10,
        price: 100,
    };
return(
    <div>
        <p>course name is {course.title}</p>
        <p>lessons: {course.lessons}</p>
        <p>duration: {course.duration} hours</p>
        <p>price: ${course.price}</p>
    </div>
)
}
export default CourseCard;