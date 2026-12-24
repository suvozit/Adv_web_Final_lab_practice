import { useContext } from "react";
import { StudentContext } from "./StudentContext";

export default function SearchBar() {

    const { query, setQuery } = useContext(StudentContext);

    return (
        <div>

            <input
                type="text"
                placeholder="Search by name or major"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

        </div>
    );
}