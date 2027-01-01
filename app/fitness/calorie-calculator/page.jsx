import HealthTool from '@/components/HealthTool';
export const metadata = {
  "title": "Calorie Calculator",
  "description": "Estimate maintenance energy by multiplying resting energy by an activity factor.",
  "alternates": {
    "canonical": "https://numzyra.com/fitness/calorie-calculator"
  },
  "openGraph": {
    "url": "https://numzyra.com/fitness/calorie-calculator",
    "title": "Calorie Calculator",
    "description": "Estimate maintenance energy by multiplying resting energy by an activity factor. For example, 1,500 kcal at rest × 1.2 gives about 1,800 kcal per day. Actual needs vary."
  },
  "twitter": {
    "title": "Calorie Calculator",
    "description": "Estimate maintenance energy by multiplying resting energy by an activity factor. For example, 1,500 kcal at rest × 1.2 gives about 1,800 kcal per day. Actual needs vary."
  }
};
export default function Page(){return <HealthTool kind="calorie"/>}
