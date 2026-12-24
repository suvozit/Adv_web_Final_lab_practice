import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import myPic from "./assets/cvpic.jpeg";

export interface Student {
    name: string,
    id: string,
    avatar: string,
    cgpa: number,
    major: string,
    courses: string[],
    credits: number
}

const studentData: Student[] = [
    {
        name: "Suvozit Ghosh",
        id: "23-55588-3",
        avatar: myPic,
        cgpa: 3.85,
        major: "Computer Science",
        courses: ["React", "Python", "Database"],
        credits: 90
    },
    {
        name: "Akash",
        id: "23-53553-3",
        avatar: "https://i.pravatar.cc/150?img=13",
        cgpa: 3.90,
        major: "Software Engineering",
        courses: ["React", "Python", "Database"],
        credits: 90
    },
    {
        name: "Anik",
        id: "23-55004-3",
        avatar: "https://i.pravatar.cc/150?img=14",
        cgpa: 3.95,
        major: "Data Science",
        courses: ["React", "Python", "Database"],
        credits: 90
    },
    {
        name: "Nusrat Jahan",
        id: "23-55616-3",
        avatar: "https://i.pravatar.cc/150?img=47",
        cgpa: 3.80,
        major: "Computer Science",
        courses: ["React", "Python", "Database"],
        credits: 90
    }
];

interface studentContextType {
    students: Student[],
    loading: boolean,
    query: string,
    setQuery: (value: string) => void,
    sortBy: string,
    setSortBy: (value: string) => void,
    favorites: string[],
    toggleFavorite: (id: string) => void,
    addStudent: (student: Student) => void,
    removeStudent: (id: string) => void
}

export const StudentContext = createContext<studentContextType>({
    students: [],
    loading: true,
    query: "",
    setQuery: () => {},
    sortBy: "default",
    setSortBy: () => {},
    favorites: [],
    toggleFavorite: () => {},
    addStudent: () => {},
    removeStudent: () => {}
});

export default function StudentProvider({
    children
}: { children: ReactNode }) {

    let [students, setStudents] = useState<Student[]>([]);
    let [loading, setLoading] = useState<boolean>(true);
    let [query, setQuery] = useState<string>("");
    let [sortBy, setSortBy] = useState<string>("default");
    let [favorites, setFavorites] = useState<string[]>([]);

    // Load Students and Favorites

    useEffect(() => {

        const timer = setTimeout(() => {

            let data = studentData;
            let favoriteData: string[] = [];

            try {

                const savedStudents =
                    localStorage.getItem("student-dashboard-students");

                if (savedStudents !== null) {

                    const parsedData = JSON.parse(savedStudents);

                    if (Array.isArray(parsedData)) {
                        data = parsedData;
                    }
                }

                const savedFavorites =
                    localStorage.getItem("student-dashboard-favorites");

                if (savedFavorites !== null) {

                    const parsedFavorites = JSON.parse(savedFavorites);

                    if (Array.isArray(parsedFavorites)) {

                        favoriteData = parsedFavorites.filter((id) =>
                            data.some((student) => student.id === id)
                        );
                    }
                }

            }
            catch {
                console.log("Error loading saved data");
            }

            setStudents(data);
            setFavorites(favoriteData);
            setLoading(false);

        }, 1500);

        return () => clearTimeout(timer);

    }, []);

    // Save Students and Favorites

    useEffect(() => {

        if (loading === false) {

            localStorage.setItem(
                "student-dashboard-students",
                JSON.stringify(students)
            );

            localStorage.setItem(
                "student-dashboard-favorites",
                JSON.stringify(favorites)
            );
        }

    }, [students, favorites, loading]);

    // Favorite Toggle

    function toggleFavorite(id: string) {

        if (favorites.includes(id)) {
            setFavorites(
                favorites.filter((favorite) => favorite !== id)
            );
        }
        else {
            setFavorites([...favorites, id]);
        }
    }

    // Add Student

    function addStudent(student: Student) {
        setStudents((previous) => [...previous, student]);
    }

    // Remove Student

    function removeStudent(id: string) {

        setStudents(
            students.filter((student) => student.id !== id)
        );

        setFavorites(
            favorites.filter((favorite) => favorite !== id)
        );
    }

    return (
        <StudentContext.Provider value={{
            students,
            loading,
            query,
            setQuery,
            sortBy,
            setSortBy,
            favorites,
            toggleFavorite,
            addStudent,
            removeStudent
        }}>

            {children}

        </StudentContext.Provider>
    );
}