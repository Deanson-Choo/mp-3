import {StyledImg, StyledMain} from "./Home.tsx";
import styled from "styled-components";

const ImgContainer = styled.div`
    max-height: 50vh;
    margin: 2vh 0;
`

export default function Employment() {
    return (
        <StyledMain id="employment-main">
            <title>Employment | Resume</title>
            <h1>Digitalization & Automation Intern</h1>
            <h2>Interned at Heraeus Medevio</h2>
            <h3>May 2025 - Aug 2025</h3>
            <ImgContainer>
            <StyledImg id="work_img" src="/heraeus_medevio_img.jpg" alt = "heraeus medevio"/>
            </ImgContainer>
            <ul id="work_list">
                <li>Built a modular Python framework integrating ClickUp’s REST API with Excel to automate ClickUp
                    workflows.
                </li>
                <li>Created a Power BI integration pipeline using Python that extracted, transformed, and loaded ClickUp
                    task data
                    into Power BI Dashboard.
                </li>
                <li>Maintained Splunk dashboards and ensured real-time operational data from manufacturing machines was
                    accurate and accessible using Search Processing Language.
                </li>
                <li>Implemented PLC programming: Designed a door interlock mechanism for wire-winding machines using
                    ladder
                    logic in EcoStruxure Machine Expert, improving safety protocols.
                </li>
            </ul>
        </StyledMain>
    )
}