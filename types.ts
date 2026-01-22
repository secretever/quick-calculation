
export enum LessonType {
  ADDITION = 'ADDITION',
  SUBTRACTION = 'SUBTRACTION',
  PLAYGROUND = 'PLAYGROUND'
}

export interface CalculationState {
  num1: number;
  num2: number;
  offset: number;
}
