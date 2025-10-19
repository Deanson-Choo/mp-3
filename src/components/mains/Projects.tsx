import {StyledImg, StyledMain} from "./Home.tsx";
import styled from "styled-components";
import {useState} from 'react';

const ImgContainer = styled.div`
    height: 28vh;
    margin: 0 auto;
`
const StyledButtonDiv = styled.div`
    @media screen and (max-width: 1000px) {
        display: inline;
        margin: 0 2%;
        width: 100%;    
        
        input {
            width: 20%;
        }
    }
`

function CheckEmpty(one: string, two: string) {
    return one == "" || two == "";
}


export default function Projects() {
    const [one, setOne] = useState<string>("");
    const [two, setTwo] = useState<string>("");
    const [output, setOutput] = useState<string>("");

    return (
        <StyledMain>
            <div className="project">
                <h1>Gesture-Controlled Humanoid Robot</h1>
                <ImgContainer>
                <StyledImg src="/walking_robot.jpg" alt="walking robot project"/>
                </ImgContainer>
                <ul>
                    <li>Developed a real-time gesture recognition system using ESP32 CAM, OpenCV and MediaPipe</li>
                    <li>Programmed and optimized robot movement logic using C in Arduino IDE</li>
                </ul>
            </div>
            <div className="project">
                <h1>ROS-Based Teleoperated Robot</h1>
                <ImgContainer>
                <StyledImg src="/ROS_car.jpg" alt="ROS robot project"/>
                </ImgContainer>
                <ul>
                    <li>Designed and implemented a ROS-based autonomous mapping system using LiDAR and SLAM</li>
                    <li>Developed low-level firmware using C bare-metal programming on Arduino Mega</li>
                </ul>
            </div>
            <div id="calc-wrapper">
                    <StyledButtonDiv><label htmlFor="one">Give a Number:</label><input id="one" value = {one} onChange = {(e) => setOne((e.target.value))}/></StyledButtonDiv>
                    <StyledButtonDiv className="number-field"><label htmlFor="two">Give a Number:</label><input id="two" value = {two} onChange = {(e) => setTwo((e.target.value))}/></StyledButtonDiv>
                    <div id="buttons">
                        <button onClick = {() => {
                            if (CheckEmpty(one,two)) {
                                setOutput("")
                            } else {
                            setOutput(String(Number(one) + Number(two)))}
                        }
                        }>+</button>
                        <button onClick = {() => {
                            if (CheckEmpty(one, two)) {
                                setOutput("")
                            } else {
                                setOutput(String(Number(one) - Number(two)))
                            }
                        }
                        }>-</button>
                        <button onClick = {() => {
                            if (CheckEmpty(one, two)) {
                                setOutput("")
                            } else {
                                setOutput(String(Number(one) * Number(two)))
                            }
                        }
                        }>*</button>
                        <button onClick = {() => {
                            if (CheckEmpty(one, two)) {
                                setOutput("")
                            } else {
                                setOutput(String(Number(one) / Number(two)))
                            }
                        }
                        }>/</button>
                        <button onClick = {() => {
                            let product = 1
                            for (let i = 0; i < Number(two); i++) {
                                product *= Number(one)
                            }
                            if (one == "" || two == "") {
                                setOutput("")
                            }
                            else {
                                setOutput(String(product))
                            }
                        }}>**</button>
                        <button onClick={() => {
                            setOne("")
                            setTwo("")
                            setOutput("")
                        }}>Clear</button>
                    </div>
                </div>
                <div id="result">
                    <p>The result is: </p>
                    <p id="output">{output}</p>
            </div>
        </StyledMain>
    )
}