import HealthTool from '@/components/HealthTool';
export const metadata = {
  "title": "BMR Calculator",
  "description": "Estimate resting energy use with the Mifflin–St Jeor equation.",
  "alternates": {
    "canonical": "https://numzyra.com/fitness/bmr-calculator"
  },
  "openGraph": {
    "url": "https://numzyra.com/fitness/bmr-calculator",
    "title": "BMR Calculator",
    "description": "Estimate resting energy use with the Mifflin–St Jeor equation. This approximates resting metabolic rate, not a laboratory measurement of basal metabolism or a daily food target."
  },
  "twitter": {
    "title": "BMR Calculator",
    "description": "Estimate resting energy use with the Mifflin–St Jeor equation. This approximates resting metabolic rate, not a laboratory measurement of basal metabolism or a daily food target."
  }
};
export default function Page(){return <HealthTool kind="bmr"/>}
