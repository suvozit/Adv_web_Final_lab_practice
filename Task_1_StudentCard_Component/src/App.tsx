import { useState, useEffect } from "react";
import "./App.css";
import Home from "./Home";
import myPic from "./assets/cvpic.jpeg";

export interface Student {
    name: string,
    id: string,
    avatar: string,
    cgpa: number,
    major: string
}

const studentData: Student[] = [
    {
        name: "Suvozit Ghosh",
        id: "23-55588-3",
        avatar: myPic,
        cgpa: 3.85,
        major: "Computer Science"
    },
    {
        name: "Akash",
        id: "23-53553-3",
        avatar: "https://i.pravatar.cc/150?img=13",
        cgpa: 3.90,
        major: "Software Engineering"
    },
    {
        name: "Anik",
        id: "23-55004-3",
        avatar: "https://i.pravatar.cc/150?img=14",
        cgpa: 3.95,
        major: "Data Science"
    },
    {
        name: "Nusrat Jahan",
        id: "23-55616-3",
        avatar: "https://i.pravatar.cc/150?img=47",
        cgpa: 3.80,
        major: "Computer Science"
    }
];

function App() {

    let [students, setStudents] = useState<Student[]>([]);
    let [loading, setLoading] = useState<boolean>(true);
    let [query, setQuery] = useState<string>("");
    let [sortBy, setSortBy] = useState<string>("default");
    let [favorites, setFavorites] = useState<string[]>([]);

    // Task 1: Simulated API Fetch

    useEffect(() => {

        const timer = setTimeout(() => {
            setStudents(studentData);
            setLoading(false);
        }, 1500);

        return () => clearTimeout(timer);

    }, []);

    // Task 2: Live Search

    let filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(query.toLowerCase()) ||
        student.major.toLowerCase().includes(query.toLowerCase())
    );

    // Task 3: Favorite Count

    function changeFavorite(id: string, value: boolean) {

        if (value === true) {
            setFavorites([...favorites, id]);
        } else {
            setFavorites(
                favorites.filter((favorite) => favorite !== id)
            );
        }
    }

    // Task 4: Dynamic Document Title

    useEffect(() => {
        document.title =
            "Dashboard — " + filteredStudents.length + " Students";

    }, [filteredStudents.length]);

    // Task 5: Sorting

    if (sortBy === "name") {
        filteredStudents.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    else if (sortBy === "cgpa") {
        filteredStudents.sort((a, b) => b.cgpa - a.cgpa);
    }

    return (
        <>
            <Home
                students={filteredStudents}
                loading={loading}
                query={query}
                setQuery={setQuery}
                setSortBy={setSortBy}
                favorites={favorites}
                changeFavorite={changeFavorite}
            />
        </>
    );
}

export default App;