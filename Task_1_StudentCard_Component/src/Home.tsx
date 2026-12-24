import { useContext, useEffect } from "react";
import { StudentContext } from "./StudentContext";
import StudentCard from "./StudentCard";
import DashboardHeader from "./DashboardHeader";
import SearchBar from "./SearchBar";
import SortControls from "./SortControls";
import AddStudentForm from "./AddStudentForm";

export default function Home() {

    const { students, loading, query, sortBy } =
        useContext(StudentContext);

    let filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(query.toLowerCase()) ||
        student.major.toLowerCase().includes(query.toLowerCase())
    );

    if (sortBy === "name") {
        filteredStudents.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }
    else if (sortBy === "cgpa") {
        filteredStudents.sort((a, b) => b.cgpa - a.cgpa);
    }

    useEffect(() => {
        document.title =
            "Dashboard — " + filteredStudents.length + " Students";

    }, [filteredStudents.length]);

    return (
        <div className="dashboard">

            <DashboardHeader />

            <div className="dashboard-controls">

                <SearchBar />

                <SortControls />

            </div>

            {loading ? (
                <>
                    <div className="spinner"></div>
                    <p>Loading Students...</p>
                </>
            ) : (
                <>
                    <AddStudentForm />

                    <p className="student-total">
                        Total Students: {filteredStudents.length}
                    </p>

                    {filteredStudents.length === 0 && (
                        <p>No Students Found</p>
                    )}

                    <div className="student-grid">

                        {filteredStudents.map((student) => (
                            <StudentCard
                                key={student.id}
                                name={student.name}
                                id={student.id}
                                avatar={student.avatar}
                                cgpa={student.cgpa}
                                major={student.major}
                                courses={student.courses}
                                credits={student.credits}
                            />
                        ))}

                    </div>
                </>
            )}

        </div>
    );
}