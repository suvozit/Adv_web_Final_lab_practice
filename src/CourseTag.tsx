
import PropTypes from "prop-types";

interface courseTagProps {
    courseName: string,
    color: string
}

export default function CourseTag({ courseName, color }: courseTagProps) {
    return (
        <span style={{
            backgroundColor: color,
            color: "#FFFFFF",
            padding: "6px 14px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "600",
            display: "inline-block",
            margin: "4px"
        }}>
            {courseName}
        </span>
    );
}

// PropTypes Validation
CourseTag.propTypes = {
    courseName: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired
};
