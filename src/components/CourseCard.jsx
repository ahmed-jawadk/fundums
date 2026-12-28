import "./course-card.css";

function CourseCard({ course, children }) {
  const { title, lessons, price = 0, challenges, isSpecial = false } = course;
  return (
    <div className="course-card">
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : `Lesssons Count: ${lessons}`}
      </p>
      <div className="info">
        {price === 0 ? <span className="free">Free</span> : <span>{price} EGP</span>}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      {children}
    </div>
  );
}

export default CourseCard;