
import { useEffect, useState } from "react";

function KeyTracker() {
    const [currentKey, setCurrentKey] = useState("");
    const [asciiValue, setAsciiValue] = useState("");

    // Speacial Key's Object

    const specialKeys = {
        Backspace: 8,
        Tab: 9,
        Enter: 13,
        Escape: 27,
        Delete: 127,
        ArrowLeft: 37,
        ArrowUp: 38,
        ArrowRight: 39,
        ArrowDown: 40,
        " ": 32,
    };

    useEffect(() => {
        const handleKeyPress = (e) => {
            setCurrentKey(e.key);

            const ascii =
                specialKeys[e.key] ??
                (e.key.length === 1 ? e.key.charCodeAt(0) : "N/A");

            setAsciiValue(ascii);
        };

        window.addEventListener("keydown", handleKeyPress);

        return () => {
            window.removeEventListener("keydown", handleKeyPress);
        };
    }, []);

    return (
        <div className="flex flex-col gap-5 items-center justify-center h-screen font-random">
            <h1 className="text-3xl text-white font-bold">
                Press Any Key To Find ASCII Code
            </h1>

            <div className="flex items-center gap-4">
                <h1 className="text-7xl text-teal-500 font-bold">
                    {currentKey === " " ? "Spacebar" : currentKey}
                </h1>

                <h1 className="text-7xl text-teal-500 font-bold">
                    : {asciiValue}
                </h1>
            </div>
        </div>
    );
}

export default KeyTracker;

