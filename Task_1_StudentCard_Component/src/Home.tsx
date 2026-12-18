
import myPic from "./assets/cvpic.jpeg";
import StudentCard from "./StudentCard";
import DashboardHeader from "./DashboardHeader";

export default function Home() {
    return (
        <div className="dashboard">

            <DashboardHeader />

            <div className="student-grid">

                <StudentCard
                    name="Suvozit Ghosh"
                    id="23-55588-3"
                    avatar={myPic}
                    cgpa={3.85}
                    major="Computer Science"
                />

                <StudentCard
                    name="Akash"
                    id="23-53553-3"
                    avatar="https://i.pravatar.cc/150?img=13"
                    cgpa={3.90}
                    major="Software Engineering"
                />

                <StudentCard
                    name="Anik"
                    id="23-55004-3"
                    avatar="https://i.pravatar.cc/150?img=14"
                    cgpa={3.95}
                    major="Data Science"
                />

                <StudentCard
                    name="Nusrat Jahan"
                    id="23-55616-3"
                    avatar="https://i.pravatar.cc/150?img=47"
                    cgpa={3.80}
                    major="Computer Science"
                />

            </div>
        </div>
    );
}
