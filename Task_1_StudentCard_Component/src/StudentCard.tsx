import { useContext } from "react";
import { StudentContext } from "./StudentContext";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import PropTypes from "prop-types";

interface studentProps {
    name: string,
    id: string,
    avatar: string,
    cgpa: number,
    major: string,
    courses: string[],
    credits: number
}

export default function StudentCard({
    name, id, avatar, cgpa, major, courses, credits
}: studentProps) {

    const { favorites, toggleFavorite, removeStudent } =
        useContext(StudentContext);

    const isFavorite = favorites.includes(id);

    const colors = ["#2563EB", "#059669", "#D97706"];

    return (
        <div className="student-card">

            {avatar ? (
                <img src={avatar} alt={name} />
            ) : (
                <div className="avatar-placeholder">
                    {name.charAt(0).toUpperCase()}
                </div>
            )}

            <h2>{name}</h2>

            <p>Student ID: {id}</p>

            <StatBadge label="CGPA: " value={cgpa} />

            <StatBadge label="Credits: " value={credits} />

            <p>Major: {major}</p>

            <h3>Enrolled Courses</h3>

            {courses.map((course, index) => (
                <CourseTag
                    key={index}
                    courseName={course}
                    color={colors[index % 3]}
                />
            ))}

            <div>

                {/* Favorite Button */}

                <button
                    onClick={() => toggleFavorite(id)}
                    aria-pressed={isFavorite}
                    style={{
                        backgroundColor: isFavorite
                            ? "#db2777"
                            : "#eef2ff",

                        color: isFavorite
                            ? "white"
                            : "#4338ca",

                        border: "none",
                        padding: "10px 18px",
                        borderRadius: "25px",
                        cursor: "pointer",
                        fontWeight: "bold",
                        transition: "0.3s"
                    }}
                >
                    {isFavorite ? "♥ Favorited" : "♡ Favorite"}
                </button>

                {/* Remove Student Button */}

                <button
                    className="remove-button"
                    onClick={() => removeStudent(id)}
                    style={{
                        backgroundColor: "#dc2626",
                        color: "white",
                        border: "none",
                        padding: "10px 18px",
                        borderRadius: "25px",
                        marginLeft: "10px",
                        cursor: "pointer",
                        fontWeight: "bold"
                    }}
                >
                    Remove Student
                </button>

            </div>

        </div>
    );
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    cgpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    courses: PropTypes.arrayOf(PropTypes.string).isRequired,
    credits: PropTypes.number.isRequired
};