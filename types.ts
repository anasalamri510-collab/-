export enum GameState {
  IDLE = 'IDLE',
  COUNTDOWN = 'COUNTDOWN',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER'
}

export interface Position {
  top: number;
  left: number;
}

export interface CircleData {
  id: number;
  position: Position;
  color: string;
  duration: number; // How long it stays visible in ms
}