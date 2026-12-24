import { useContext } from "react";
import { StudentContext } from "./StudentContext";

export default function SortControls() {

    const { setSortBy } = useContext(StudentContext);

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