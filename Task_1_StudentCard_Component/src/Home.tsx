import StudentCard from "./StudentCard";
import DashboardHeader from "./DashboardHeader";
import SearchBar from "./SearchBar";
import SortControls from "./SortControls";
import type { Student } from "./App";

interface homeProps {
    students: Student[],
    loading: boolean,
    query: string,
    setQuery: (value: string) => void,
    setSortBy: (value: string) => void,
    favorites: string[],
    changeFavorite: (id: string, value: boolean) => void
}

export default function Home({
    students, loading, query, setQuery,
    setSortBy, favorites, changeFavorite
}: homeProps) {

    return (
        <div className="dashboard">

            <DashboardHeader
                favoriteCount={favorites.length}
            />

            <div className="dashboard-controls">

                <SearchBar
                    query={query}
                    setQuery={setQuery}
                />

                <SortControls setSortBy={setSortBy} />

            </div>

            {loading ? (
                <>
                    <div className="spinner"></div>
                    <p>Loading Students...</p>
                </>
            ) : (
                <>
                    <p className="student-total">
                        Total Students: {students.length}
                    </p>

                    {students.length === 0 && (
                        <p>No Students Found</p>
                    )}

                    <div className="student-grid">

                        {students.map((student) => (
                            <StudentCard
                                key={student.id}
                                name={student.name}
                                id={student.id}
                                avatar={student.avatar}
                                cgpa={student.cgpa}
                                major={student.major}
                                favorite={favorites.includes(student.id)}
                                changeFavorite={changeFavorite}
                            />
                        ))}

                    </div>
                </>
            )}

        </div>
    );
}