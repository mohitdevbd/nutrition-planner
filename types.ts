export enum Screen {
  Welcome,
  MealPlan,
  Tips,
  Routine,
  StageSelection,
  Profile,
  HealthInfo,
  Login,
  Signup
}

export interface UserData {
  name: string;
  dueDate: string;
  prePregnancyWeight: number;
  currentWeight: number;
  heightFeet: number;
  heightInches: number;
  pregnancyMonth: number;
}