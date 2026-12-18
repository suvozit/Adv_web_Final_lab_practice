
import PropTypes from "prop-types";

interface statBadgeProps {
    label: string,
    value: string | number
}

export default function StatBadge({ label, value }: statBadgeProps) {
    return (
        <div>
            <span>{label}</span>
            <strong>{value}</strong>
        </div>
    );
}

// PropTypes Validation
StatBadge.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]).isRequired
};
