import { useState, useContext, useEffect } from "react";
import type { FormEvent } from "react";
import { StudentContext } from "./StudentContext";

interface formErrors {
    name: string,
    id: string,
    major: string,
    cgpa: string,
    credits: string
}

export default function AddStudentForm() {

    const { students, addStudent, setQuery } =
        useContext(StudentContext);

    let [name, setName] = useState<string>("");
    let [id, setId] = useState<string>("");
    let [major, setMajor] = useState<string>("");
    let [cgpa, setCgpa] = useState<string>("");
    let [credits, setCredits] = useState<string>("");
    let [courses, setCourses] = useState<string>("");

    let [errors, setErrors] = useState<formErrors>({
        name: "",
        id: "",
        major: "",
        cgpa: "",
        credits: ""
    });

    let [message, setMessage] = useState<string>("");

    // Success Notification

    useEffect(() => {

        if (message !== "") {

            const timer = setTimeout(() => {
                setMessage("");
            }, 3000);

            return () => clearTimeout(timer);
        }

    }, [message]);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {

        e.preventDefault();

        let newErrors: formErrors = {
            name: "",
            id: "",
            major: "",
            cgpa: "",
            credits: ""
        };

        // Name Validation

        if (name.trim() === "") {
            newErrors.name = "Full name is required";
        }

        // ID Validation

        if (!/^[0-9]{2}-[0-9]{5}-[0-9]{1}$/.test(id.trim())) {
            newErrors.id = "Invalid ID format. Example: 23-55588-3";
        }
        else if (students.some((student) =>
            student.id === id.trim()
        )) {
            newErrors.id = "Student ID already exists";
        }

        // Major Validation

        if (major.trim() === "") {
            newErrors.major = "Major is required";
        }

        // GPA Validation

        if (
            cgpa.trim() === "" ||
            isNaN(Number(cgpa)) ||
            Number(cgpa) < 0 ||
            Number(cgpa) > 4
        ) {
            newErrors.cgpa = "GPA must be between 0 and 4.0";
        }

        // Credits Validation

        if (
            credits.trim() === "" ||
            !Number.isFinite(Number(credits)) ||
            Number(credits) < 0
        ) {
            newErrors.credits = "Enter valid credits";
        }

        setErrors(newErrors);

        // Stop Submission If Error Exists

        if (
            newErrors.name ||
            newErrors.id ||
            newErrors.major ||
            newErrors.cgpa ||
            newErrors.credits
        ) {
            return;
        }

        // Different Student Pictures

        const pictures = [
            "https://i.pravatar.cc/150?img=44",
            "https://i.pravatar.cc/150?img=45",
            "https://i.pravatar.cc/150?img=25",
            "https://i.pravatar.cc/150?img=32",
            "https://i.pravatar.cc/150?img=16",
            "https://i.pravatar.cc/150?img=49"
        ];

        const picture = pictures.find((pic) =>
            !students.some((student) => student.avatar === pic)
        );

        // Add New Student

        addStudent({
            name: name.trim(),
            id: id.trim(),
            major: major.trim(),
            cgpa: Number(cgpa),
            avatar: picture || "",
            courses: courses.split(",")
                .map((course) => course.trim())
                .filter((course) => course !== ""),
            credits: Number(credits)
        });

        // Clear Search

        setQuery("");

        // Success Message

        setMessage(id.trim());

        // Reset Form

        setName("");
        setId("");
        setMajor("");
        setCgpa("");
        setCredits("");
        setCourses("");
    }

    return (
        <form
            className="add-form"
            onSubmit={handleSubmit}
            noValidate
        >

            <h2>Add Student</h2>

            <label>Full Name</label>

            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            {errors.name && (
                <p className="error">{errors.name}</p>
            )}

            <label>Student ID</label>

            <input
                type="text"
                placeholder="23-55588-3"
                value={id}
                onChange={(e) => setId(e.target.value)}
            />

            {errors.id && (
                <p className="error">{errors.id}</p>
            )}

            <label>Major</label>

            <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
            />

            {errors.major && (
                <p className="error">{errors.major}</p>
            )}

            <label>GPA</label>

            <input
                type="number"
                step="0.01"
                value={cgpa}
                onChange={(e) => setCgpa(e.target.value)}
            />

            {errors.cgpa && (
                <p className="error">{errors.cgpa}</p>
            )}

            <label>Credits</label>

            <input
                type="number"
                min="0"
                step="any"
                placeholder="Enter completed credits"
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
            />

            {errors.credits && (
                <p className="error">{errors.credits}</p>
            )}

            <label>Courses (comma-separated)</label>

            <input
                type="text"
                placeholder="React, Python, Database"
                value={courses}
                onChange={(e) => setCourses(e.target.value)}
            />

            <button type="submit">Add Student</button>

            {/* Success Notification */}

            {message && (
                <div
                    role="status"
                    style={{
                        position: "fixed",
                        top: "25px",
                        right: "25px",
                        maxWidth: "calc(100vw - 50px)",
                        backgroundColor: "#f0fdf4",
                        color: "#166534",
                        border: "1px solid #86efac",
                        padding: "18px 25px",
                        borderRadius: "12px",
                        boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                        zIndex: 1000,
                        display: "flex",
                        alignItems: "center",
                        gap: "15px"
                    }}
                >

                    <span style={{
                        backgroundColor: "#16a34a",
                        color: "white",
                        borderRadius: "50%",
                        padding: "8px 14px",
                        fontSize: "20px"
                    }}>
                        ✓
                    </span>

                    <div>

                        <strong>
                            Student added successfully!
                        </strong>

                        <p style={{
                            fontSize: "14px",
                            marginTop: "5px"
                        }}>
                            Student ID: {message}
                        </p>

                    </div>

                </div>
            )}

        </form>
    );
}