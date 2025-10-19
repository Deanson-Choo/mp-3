import Header from "./Header.tsx";
import Nav from "./Nav.tsx";
import Footer from "./Footer.tsx";
import {Route, Routes} from "react-router";
import Home from "./mains/Home.tsx";
import Education from "./mains/Education.tsx";
import Employment from "./mains/Employment.tsx";
import Achievements from "./mains/Achievements.tsx";
import Competitions from "./mains/Competitions.tsx";
import Hobbies from "./mains/Hobbies.tsx";
import Projects from "./mains/Projects.tsx";
import styled from "styled-components";

const PageWrapper = styled.div`
    width: 80vw;
    margin: 0 auto;
    text-align: center;
`;

const NavMainContainer = styled.div`
    display: flex;
    width: 100%;
    
    @media screen and (max-width: 750px) {
        flex-direction: column;
    }
`

export default function Root() {
    return(
        <PageWrapper>
            <Header/>
            <NavMainContainer>
            <Nav/>
            <Routes>
                <Route path = {`/`} element = {<Home/>}/>
                <Route path = {`/education`} element = {<Education/>}/>
                <Route path = {`/employment`} element = {<Employment/>}/>
                <Route path = {`/achievements`} element = {<Achievements/>}/>
                <Route path = {`/competitions`} element = {<Competitions/>}/>
                <Route path = {`/hobbies`} element = {<Hobbies/>}/>
                <Route path = {`/projects`} element = {<Projects/>}/>
            </Routes>
            </NavMainContainer>
            <Footer/>
        </PageWrapper>
    )
}