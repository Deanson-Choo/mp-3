import styled from 'styled-components';

export const StyledMain = styled.main`
    padding: 1% 1%;
    background-color: #80A1D4;
    width: 70%;
    height: 100vh;
    font-size: calc(1.2vh + 0.6vw);
    
    h1 {
        font-size: calc(2vh + 2vw);
    }
    
    h2 {
        font-size: calc(1.5vh + 1.5vw);
    }
    
    h3 {
        font-size: calc(1.5vh + 1.0vw);
    }
    
    
    @media screen and (max-width: 750px) {
        width: 100%;
    }
`

export const StyledImg = styled.img`
    max-width: 100%;
    max-height: 100%;         
    width: auto;              
    height: auto;
`

const ImgContainer = styled.div`
    height: 80vh;
    margin: 2%;
`


export default function Home() {
    return (
        <StyledMain>
            <title>Home | Deanson's Resume</title>
            <ImgContainer>
                <StyledImg id="resume_img" src="/resume_img.jpg" alt="Deanson Choo"/>
            </ImgContainer>
            <p className="description">
                Hi, I'm Deanson, a Year 3 Computer Engineering student at NUS, and I am interested in robotics and smart
                systems.
                Being a curious learner, I am enthusiastic about embarking on fun tech projects and hope to contribute
                to meaningful real-world innovations in the future.
            </p>
        </StyledMain>
    )
}