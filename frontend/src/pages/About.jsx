
import React from "react";
import Count from "../hooks/Count";
import Greeting from "../components/ui/Greeting";
import { StudentContext } from "../StudentContext";
import SocketDemo from "../SocketDemo";

const About = () => {
    let name = "Vaishnavi";

    return (
        <div>
            <h1>About Dashboard</h1>

            <SocketDemo />

            <StudentContext.Provider value={name}>
                <Greeting />
            </StudentContext.Provider>

            <Count />
        </div>
    );
};

export default About;
