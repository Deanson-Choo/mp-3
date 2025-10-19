import {StyledMain, StyledImg} from "./Home.tsx";
import styled from "styled-components";

const ImgContainer = styled.div`
    height: 80vh;
    margin: 2% 0;
`

export default function Achievements() {
    return (
        <StyledMain>
            <h1>1. Orbital Project</h1>
            <ImgContainer>
            <StyledImg id="orbital_img" src="/orbital.jpg" alt="image of certificate for Orbital, a software project"/>
            </ImgContainer>
            <p className="description">I designed a Gesture-Controlled humanoid robot which earned me a certificate of
                Apollo achievement. More information can be found under the projects section
            </p>
        </StyledMain>
    )
}