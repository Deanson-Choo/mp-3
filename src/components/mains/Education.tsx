import {StyledMain, StyledImg} from "./Home.tsx";
import styled from "styled-components";

const ImgContainer = styled.div`
    height: 40vh;
`

export default function Education() {
    return (
        <StyledMain id="education_main">
            <title>Education | Resume</title>
            <h1>1. National University of Singapore</h1>
            <p id="major-text">Bachelor of Engineering | Computer Engineering</p>
            <p className="sch-year">Aug 2023 - May 2027</p>
            <ImgContainer>
                <StyledImg className="sch_img" src="/nus-logo.jpg" alt="Logo of National University of Singapore"/>
            </ImgContainer>
            <hr/>
            <h1>2. St Andrew's Junior College</h1>
            <p className="sch-year">Jan 2019 - Dec 2020</p>
            <ImgContainer>
            <StyledImg className="sch_img" src="/sajc-img.png" alt="Logo of St Andrew's Junior College"/>
            </ImgContainer>
        </StyledMain>
    )
}







