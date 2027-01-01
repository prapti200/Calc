import HealthTool from '@/components/HealthTool';
export const metadata = {
  "title": "Ideal Weight Calculator",
  "description": "There is no single ideal weight.",
  "alternates": {
    "canonical": "https://numzyra.com/fitness/ideal-weight-calculator"
  },
  "openGraph": {
    "url": "https://numzyra.com/fitness/ideal-weight-calculator",
    "title": "Ideal Weight Calculator",
    "description": "There is no single ideal weight. This tool multiplies height in metres squared by 18.5 and 25 to show the adult BMI reference interval. The upper boundary is excluded before rounding."
  },
  "twitter": {
    "title": "Ideal Weight Calculator",
    "description": "There is no single ideal weight. This tool multiplies height in metres squared by 18.5 and 25 to show the adult BMI reference interval. The upper boundary is excluded before rounding."
  }
};
export default function Page(){return <HealthTool kind="ideal"/>}
