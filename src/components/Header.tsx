import styled from 'styled-components';

export default function Header(){

    const StyledHeader = styled.header`
        text-align: left;
        background-color: burlywood;
        
        h1 {
            font-size: calc(2vh + 2vw);
        }
        
        p {
            font-size: calc(1.2vh + 0.6vw);
        }
        
        @media screen and (max-width: 750px) {
            text-align: center;
            background-color: burlywood;
        }
    `


    return (
        <StyledHeader>
            <h1>Deanson Choo</h1>
            <p>Overview Of My Resume</p>
        </StyledHeader>
    )
}