
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import PropTypes from "prop-types";

interface studentProps {
    name: string,
    id: string,
    avatar: string,
    cgpa: number,
    major: string
}

export default function StudentCard({ name, id, avatar, cgpa, major }: studentProps) {
    return (
        <div className="student-card">
            <img src={avatar} alt={name} />

            <h2>{name}</h2>

            <p>Student ID: {id}</p>

            <StatBadge label="CGPA" value={cgpa} />
            <StatBadge label="Credits" value={90} />

            <p>Major: {major}</p>

            <h3>Enrolled Courses</h3>

            <CourseTag courseName="React" color="#2563EB" />
            <CourseTag courseName="Python" color="#059669" />
            <CourseTag courseName="Database" color="#D97706" />
        </div>
    );
}

// PropTypes Validation
StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    cgpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired
};
