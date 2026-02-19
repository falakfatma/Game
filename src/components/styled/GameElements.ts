import styled from 'styled-components';

export const GameContainer = styled.div`
  position: relative;
  width: 800px;
  height: 600px;
  margin: 0 auto;
  overflow: hidden;
  background-color: #87CEEB;
  border: 2px solid #333;
`;

export const Mario = styled.div<{ x: number; y: number }>`
  position: absolute;
  width: 40px;
  height: 60px;
  background-color: red;
  left: ${props => props.x}px;
  bottom: ${props => props.y}px;
  transition: transform 0.1s;
`;

export const Platform = styled.div<{ x: number; y: number; width: number }>`
  position: absolute;
  height: 20px;
  background-color: #4a7325;
  left: ${props => props.x}px;
  bottom: ${props => props.y}px;
  width: ${props => props.width}px;
`;

export const ScoreDisplay = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 24px;
  color: white;
  font-family: 'Press Start 2P', cursive;
  text-shadow: 2px 2px 0 #000;
`; 