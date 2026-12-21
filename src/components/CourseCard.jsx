import "./course-card.css";

function CourseCard({ course, children }) {
    const { title = "Unknown", lessons, price = 0 } = course;
    let priceText = price === 0 ? "Free" : `$${price} USD`;
    let lessonsText = lessons === undefined ? "No lessons" : `${lessons} lessons`;
    return (
        <div className="course-card">
            <p>course name is {title}</p>
            <p>lessons: {lessonsText}</p>
            <p>price: {priceText}</p>
            {children}
        </div>
    );
}
export default CourseCard;