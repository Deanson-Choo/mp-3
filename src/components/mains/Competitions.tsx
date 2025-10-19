import {StyledImg, StyledMain} from "./Home.tsx";
import styled from "styled-components";

const ImgContainer = styled.div`
    height: 70vh;
    margin: 2vh 0;
`

export default function Competitions() {
    return (
        <StyledMain>
            <h1>DSTA BrainHack 2024 – AI/ML Hackathon</h1>
            <ImgContainer>
            <StyledImg id="dsta_pic" src="/dsta-brainhack.png" alt="DSTA brainhack poster"/>
            </ImgContainer>
            <p className="description">Participated in BrainHack 2023, tackling AI/ML challenges in speech recognition
                (ASR), computer vision (CV), and natural language processing (NLP).</p>
        </StyledMain>
    )
}
