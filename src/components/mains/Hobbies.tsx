import {StyledImg, StyledMain} from "./Home.tsx";
import styled from "styled-components";

const ImgContainer = styled.div`
    height: 30vh;
`

export default function Hobbies() {
    return (
        <StyledMain>
            <div className="hobbies">
                <h1>Solving The Rubik's Cube</h1>
                <ImgContainer>
                <StyledImg src="/rubik's_cube.jpg" alt="rubik's cube"/>
                </ImgContainer>
                <p> I can solve the rubik's cube under 20 seconds on average. </p>
            </div>
            <div className="hobbies">
                <h1>Cycling</h1>
                <ImgContainer>
                <StyledImg src="/cycling.jpg" alt="woman cycling"/>
                </ImgContainer>
                <p> I like cycling and taking in the sights of the city.</p>
            </div>
        </StyledMain>
    )
}