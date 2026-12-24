interface sortProps {
    setSortBy: (value: string) => void
}

export default function SortControls({ setSortBy }: sortProps) {

    return (
        <div>
            <button onClick={() => setSortBy("name")}>
                Name (A-Z)
            </button>

            <button onClick={() => setSortBy("cgpa")}>
                GPA (High to Low)
            </button>

            <button onClick={() => setSortBy("default")}>
                Default Order
            </button>
        </div>
    );
}