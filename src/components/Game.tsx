import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import {
  setMarioPosition,
  setVelocity,
  setJumping,
  updateScore,
} from '../store/gameSlice';
import {
  GameContainer,
  Mario,
  Platform,
  ScoreDisplay,
} from './styled/GameElements';

const GRAVITY = 0.5;
const JUMP_FORCE = 12;
const MOVEMENT_SPEED = 5;

export const Game = () => {
  const dispatch = useDispatch();
  const { marioPosition, velocity, isJumping, platforms, score } = useSelector(
    (state: RootState) => state.game
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'ArrowLeft':
          dispatch(setVelocity({ x: -MOVEMENT_SPEED, y: velocity.y }));
          break;
        case 'ArrowRight':
          dispatch(setVelocity({ x: MOVEMENT_SPEED, y: velocity.y }));
          break;
        case 'Space':
          if (!isJumping) {
            dispatch(setJumping(true));
            dispatch(setVelocity({ x: velocity.x, y: JUMP_FORCE }));
          }
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'ArrowLeft':
        case 'ArrowRight':
          dispatch(setVelocity({ x: 0, y: velocity.y }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [dispatch, velocity.y, velocity.x, isJumping]);

  useEffect(() => {
    const gameLoop = setInterval(() => {
      let newX = marioPosition.x + velocity.x;
      let newY = marioPosition.y + velocity.y;
      let newVelocityY = velocity.y - GRAVITY;

      // Check platform collisions
      let isOnPlatform = false;
      platforms.forEach((platform) => {
        if (
          newX + 40 > platform.x &&
          newX < platform.x + platform.width &&
          newY <= platform.y + 20 &&
          newY > platform.y
        ) {
          newY = platform.y + 20;
          newVelocityY = 0;
          isOnPlatform = true;
        }
      });

      // Update jumping state
      if (isOnPlatform) {
        dispatch(setJumping(false));
      }

      // Boundary checks
      if (newX < 0) newX = 0;
      if (newX > 760) newX = 760;
      if (newY < 0) newY = 0;

      dispatch(setMarioPosition({ x: newX, y: newY }));
      dispatch(setVelocity({ x: velocity.x, y: newVelocityY }));
      dispatch(updateScore(score + 1));
    }, 1000 / 60); // 60 FPS

    return () => clearInterval(gameLoop);
  }, [dispatch, marioPosition, velocity, platforms, score]);

  return (
    <GameContainer>
      <ScoreDisplay>Score: {score}</ScoreDisplay>
      <Mario x={marioPosition.x} y={marioPosition.y} />
      {platforms.map((platform, index) => (
        <Platform
          key={index}
          x={platform.x}
          y={platform.y}
          width={platform.width}
        />
      ))}
    </GameContainer>
  );
};

export default Game; 