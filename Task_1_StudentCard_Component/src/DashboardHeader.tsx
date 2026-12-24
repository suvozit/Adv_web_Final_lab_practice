interface headerProps {
    favoriteCount: number
}

export default function DashboardHeader({
    favoriteCount
}: headerProps) {

    return (
        <header>

            <h1>Student Dashboard</h1>
            <p>Manage your academic information</p>

            <nav>
                <a href="#home">Home</a>
                <a href="#students">Students</a>
                <a href="#courses">Courses</a>
                <a href="#about">About</a>
            </nav>

            <h3>Total Favorites: {favoriteCount}</h3>

        </header>
    );
}