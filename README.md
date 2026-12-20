# Nutrition Planner

![React](https://img.shields.io/badge/React-BBFF39?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-151815?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-151815?style=flat-square) ![Bangla UI](https://img.shields.io/badge/Bangla%20UI-151815?style=flat-square)

A Bangla meal planning interface with stage selection, meal cards and daily routines.

[**Live preview ↗**](https://mohitdevbd.github.io/mohitdevbd/nutrition-planner/) &nbsp; · &nbsp; [**Case study**](https://mohitdevbd.github.io/mohitdevbd/nutrition-planner/case/) &nbsp; · &nbsp; [All projects](https://mohitdevbd.github.io/mohitdevbd/)

[![Nutrition Planner — desktop and mobile screenshots](https://raw.githubusercontent.com/mohitdevbd/mohitdevbd/47fb55887fa94fe7d5e511b644cbcfc7dd968c1a/docs/screens/nutrition-planner.jpg)](https://mohitdevbd.github.io/mohitdevbd/nutrition-planner/)

## Case study · Organizing meal ideas in Bangla

**The challenge**  
A reader browsing a long nutrition guide may find it hard to connect a meal idea to a particular stage or daily routine.

**Design decisions**  
I separated stage selection, meal cards and the routine screen so a reader can move between planning and day-to-day browsing in Bangla.

**What you can verify**  
Explore a fictional profile and compare the meal cards with the routine. The content is illustrative and provides no personalized health guidance.

## Explore a daily routine

1. Use a fictional profile to explore the Bangla onboarding screens.
2. Select a stage and browse the meal cards for that stage.
3. Compare the meal plan with the daily routine and tips screens.

> [!NOTE]
> The interface uses example content with AI services disabled. It provides no personalized medical advice. Do not enter health information.

## Run locally

Use Node.js 22.13+ or 24 and npm. From the repository root, run

```bash
npm ci --legacy-peer-deps
npm run dev
```

Open the URL printed in the terminal. Run `npm run build` to create a production build.

## Explore the code

- [Meal data](./data/mealData.ts)
- [Routine screen](./components/RoutineScreen.tsx)

---

[More projects by Mohit](https://github.com/mohitdevbd?tab=repositories)
