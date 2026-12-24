import { useState } from "react";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import PropTypes from "prop-types";

interface studentProps {
    name: string,
    id: string,
    avatar: string,
    cgpa: number,
    major: string,
    favorite: boolean,
    changeFavorite: (id: string, value: boolean) => void
}

export default function StudentCard({
    name, id, avatar, cgpa, major,
    favorite, changeFavorite
}: studentProps) {

    let [isFavorite, setIsFavorite] = useState<boolean>(favorite);

    function toggleFavorite() {
        setIsFavorite(!isFavorite);
        changeFavorite(id, !isFavorite);
    }

    return (
        <div className="student-card">

            <img src={avatar} alt={name} />

            <h2>{name}</h2>

            <p>Student ID: {id}</p>

            <StatBadge label="CGPA: " value={cgpa} />
            <StatBadge label="Credits: " value={90} />

            <p>Major: {major}</p>

            <h3>Enrolled Courses</h3>

            <CourseTag courseName="React" color="#2563EB" />
            <CourseTag courseName="Python" color="#059669" />
            <CourseTag courseName="Database" color="#D97706" />

            <div>
                <button
                    onClick={toggleFavorite}
                    style={{ color: isFavorite ? "red" : "gray" }}
                >
                    {isFavorite ? "♥ Favorite" : "♡ Favorite"}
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
    favorite: PropTypes.bool.isRequired,
    changeFavorite: PropTypes.func.isRequired
};