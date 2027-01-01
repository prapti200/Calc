import HealthTool from '@/components/HealthTool';
export const metadata = {
  "title": "BMI Calculator",
  "description": "Divide weight in kilograms by height in metres squared.",
  "alternates": {
    "canonical": "https://numzyra.com/bmi-calculator"
  },
  "openGraph": {
    "url": "https://numzyra.com/bmi-calculator",
    "title": "BMI Calculator",
    "description": "Divide weight in kilograms by height in metres squared. For example, 70 kg at 1.75 m gives a BMI of 22.9. BMI does not distinguish muscle from fat."
  },
  "twitter": {
    "title": "BMI Calculator",
    "description": "Divide weight in kilograms by height in metres squared. For example, 70 kg at 1.75 m gives a BMI of 22.9. BMI does not distinguish muscle from fat."
  }
};
export default function Page(){return <HealthTool kind="bmi"/>}
