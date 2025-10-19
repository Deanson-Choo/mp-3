import {Link} from "react-router";
import styled from "styled-components";

export default function Nav() {
    const StyledListItem = styled.li`
        text-decoration: none;
        list-style: none;
        background-color: #DED9E2;
        font-size: calc(1.5vh + 1.0vw);
        width: 80%;
        padding:3% 0;
        
        a {
            color: black;
        }
        
        @media screen and (max-width: 750px)  {
            width: auto;
            font-size: calc(1.2vh + 0.8vw);
            padding: 0; 
        }
    `

    const StyledUl = styled.ul`
        padding: 0;
        margin: 0;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;
        
        @media screen and (max-width: 750px) {
        flex-direction: row;
    }
    `
    const StyledNav = styled.nav`
        width: 30%; 
        height: auto;
        background-color: cornflowerblue;
        
        @media screen and (max-width: 750px) {
        width: 100%;
    }
    `


    return(
        <StyledNav>
            <StyledUl>
                <StyledListItem><Link to = {`/`}>Home</Link></StyledListItem>
                <StyledListItem><Link to ={`/education`}>Education</Link></StyledListItem>
                <StyledListItem><Link to ={`/employment`}>Employment</Link></StyledListItem>
                <StyledListItem><Link to ={`/achievements`}>Achievements</Link></StyledListItem>
                <StyledListItem><Link to ={`/hobbies`}>Hobbies</Link></StyledListItem>
                <StyledListItem><Link to ={`/competitions`}>Competitions</Link></StyledListItem>
                <StyledListItem><Link to ={`/projects`}>Projects</Link></StyledListItem>
            </StyledUl>
        </StyledNav>
    )
}