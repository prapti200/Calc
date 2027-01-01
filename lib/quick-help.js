import { renderPercent } from './percent-modes.js';
// Tool-specific examples are deliberately independent of the visitor's values.
const notes = {
 'general-loan':['Enter the amount borrowed, annual rate and term in years.','Monthly payment','For 100,000 at 12% for one year, the monthly rate is 1%. Using 12 equal payments gives 8,884.88 a month before fees.'],
 loan:['Use the financed amount after any down payment.','Bike instalments','A 120,000 bike with 20,000 paid upfront leaves 100,000 to finance. At 12% annually over 12 months the EMI is 8,884.88, excluding fees.'],
 inflation:['Use an annual rate, not the sum of several years.','Compounding','At 10% per year, 100 grows to 110 after year one. In year two, 110 × 1.10 = 121.'],
 heloc:['Keep the credit limit separate from what you actually draw.','Interest-only period','A constant 50,000 balance at 7.5% costs 50,000 × 0.075 ÷ 12 = 312.50 in monthly interest. Repaying principal increases the payment.'],
 salary:['Start with annual CTC. Select the applicable tax settings.','Annual vs monthly','An annual CTC of ₹12,00,000 averages ₹1,00,000 a month before employer costs, taxes and deductions. It is not the amount deposited in your account.'],
 roi:['Enter your original cost and the total returned, including principal.','Return on investment','10,000 invested and 12,500 returned gives 2,500 profit. Divide by the cost: 2,500 ÷ 10,000 × 100 = 25%.'],
 sip:['Enter a monthly contribution and an assumed annual return.','Contributions vs growth','At zero return, 1,000 a month for one year is 12 × 1,000 = 12,000. A positive return is an assumption, not a guaranteed payout.'],
 disc:['Use the original price. Each discount applies to the reduced price.','Discount then tax','120 less 25% is 90. With no coupon and 8% tax, the total is 90 × 1.08 = 97.20.'],
 bf:['Use the same measurement system for all circumferences.','Navy estimate','For the male metric equation, height 175 cm, waist 85 cm and neck 38 cm give a waist–neck difference of 47 cm and about 16.9% body fat. This is an estimate.'],
 'pregnancy-weight':['Compare current weight with pre-pregnancy weight in the same units.','Weight change','If you started at 60 kg and now weigh 66 kg, the change is 66 − 60 = 6 kg. A clinician can interpret the result for your pregnancy.'],
 ovulation:['Use the first day of bleeding, not the last day.','Date estimate','With a 28-day cycle and a 14-day luteal phase, the estimate is 14 days after the start: May 1 → May 15. Dates can vary. Do not rely on this for contraception.'],
 period:['Cycle length runs from one period start to the next.','Next start date','May 1 plus a 28-day cycle gives May 29. Bleeding duration describes how long a period lasts, not the gap between periods.'],
 protein:['Select the weight unit and goal before reading grams per day.','Reading the estimate','For a factor of 2 g/kg, a weight of 75 kg gives 75 × 2 = 150 g/day. The multiplier depends on your selection and is not a personal prescription.'],
 bsa:['Check your height and weight units before comparing formulas.','Mosteller formula','For 175 cm and 70 kg, take the square root of (175 × 70 ÷ 3,600) to get 1.84 m². Do not use this estimate to set a medication dose.'],
 pct:['“Of” asks for a part. “What percent” asks for a percentage.','20% of 280','Divide 20 by 100 to get 0.2, then multiply by 280. The answer is 56. Reverse check: 56 ÷ 280 = 0.2.'],
 gcd:['Separate whole numbers with commas.','Largest shared divisor','24, 36 and 60 divide evenly by 12, giving 2, 3 and 5. Those share no factor above 1, so the GCD is 12.'],
 stats:['Enter one list of numbers. Repeated values count separately.','Mean vs median','For 2, 4 and 15, the mean is 21 ÷ 3 = 7. The sorted middle value is 4, so the median is 4.'],
 binary:['Use only 0 and 1. Check which operation is selected.','Binary addition','1010₂ is 10 and 0110₂ is 6 in decimal. Their sum is 16, written 10000₂.'],
 hex:['Use digits 0–9 and letters A–F. A represents 10.','Hex addition','1A is 16 + 10 = 26. Add 06 to get 32 in decimal, or 20 in hexadecimal.'],
 'half-life':['Use the same time unit for elapsed time and half-life.','Repeated halving','After 15 years with a half-life of 5 years, three halvings have passed: 100 → 50 → 25 → 12.5.'],
 log:['The argument must be positive. The base cannot be 1.','A logarithm is an exponent','With base 10 and argument 1,000, the answer is 3 because 10³ = 1,000.'],
 ratio:['Keep both ratios in the same order, such as width : height.','Match a 16:9 screen','For a width of 1,920 pixels, calculate the height as 1,920 × 9 ÷ 16 = 1,080 pixels.'],
 root:['Use degree 2 for square roots and 3 for cube roots.','Check the answer','The cube root of −27 is −3 because (−3) × (−3) × (−3) = −27. Even roots of negative numbers are not real.'],
 lcm:['Use whole numbers for repeating intervals.','First shared multiple','12, 24, 36 and 18, 36 first meet at 36. Two events repeating every 12 and 18 minutes line up after 36 minutes.'],
 gcf:['Enter at least two positive whole numbers.','Equal groups','48 and 180 can form 12 identical groups of 4 and 15. No larger group count divides both totals evenly.'],
 factor:['Enter a whole number. Each factor divides it without a remainder.','Pair factors','For 12, the positive pairs are 1 × 12, 2 × 6 and 3 × 4. The prime factorization is 2² × 3.'],
 'sci-notation':['Move the decimal until the first number is at least 1 and below 10 in magnitude.','Powers of ten','1,234,500 becomes 1.2345 × 10⁶ because the decimal moves six places to the left.'],
 volume:['Select the shape and unit. Radius is half the diameter.','Cylinder: radius 3 cm, height 10 cm','The base area is π × 3² = 9π cm². Multiply by 10 cm to get 90π ≈ 282.74 cm³. Divide by 1,000 for 0.28274 L.'],
 slope:['Enter each point as an x and y pair. Keep the point order consistent.','Rise divided by run','From (1, 2) to (5, 10), rise = 10 − 2 = 8 and run = 5 − 1 = 4. Slope = 8 ÷ 4 = 2. A vertical line has undefined slope.'],
 area:['Measure all sides in the same unit. The answer uses square units.','Rectangle','A 7 m by 6 m floor covers 7 × 6 = 42 m². This measures the floor, not the length of its border.'],
 distance:['Choose 2D for a plane or 3D if you also have a z coordinate.','Straight-line distance','From (1, 2) to (4, 6), the differences are 3 and 4. The distance is √(3² + 4²) = 5 units.'],
 circle:['Select the measurement you know. A diameter spans the full circle.','Radius of 7 cm','Diameter = 14 cm. Circumference = 14π ≈ 43.98 cm. Area = 49π ≈ 153.94 cm².'],
 'surface-area':['Surface area measures the outside, not the space inside.','Six faces of a cube','With a 4 cm edge, one face covers 16 cm². All six faces cover 6 × 16 = 96 cm².'],
 pythagorean:['The hypotenuse is the longest side, opposite the right angle.','Find the hypotenuse','For legs 5 and 12, the squared lengths total 25 + 144 = 169. Their square root is 13.'],
 'right-triangle':['Select the pair of measurements you know. The legs meet at 90°.','Area from the legs','Legs of 3 cm and 4 cm form half a 3 × 4 rectangle. Area = 3 × 4 ÷ 2 = 6 cm².'],
 gpa:['Enter credits and the grade for each course using one grading scale.','Weighted grade points','Three credits at 4.0 and two at 3.0 give (3 × 4 + 2 × 3) ÷ 5 = 3.6.'],
 stair:['Use the full floor-to-floor height for total rise.','Height per riser','If the design uses 14 equal risers for 108 inches, each rises 108 ÷ 14 ≈ 7.71 inches. Verify applicable building rules before construction.'],
 gravel:['Check the units: depth is often in inches, not feet.','Volume before waste','For a 20 ft × 10 ft bed, 3 inches equals 0.25 ft. Volume = 50 ft³, or 50 ÷ 27 ≈ 1.85 yd³.'],
 density:['Choose what to solve for and supply the other two values.','Mass divided by volume','A mass of 250 g in 125 cm³ has density 250 ÷ 125 = 2 g/cm³.'],
 grade:['Current grade excludes the final. Enter its weight as a percentage.','Required exam score','For an 86% current grade, an 88% target and a 20% final, solve (88 − 86 × 0.8) ÷ 0.2 = 96%.'],
 'bra-size':['Keep the tape level. Choose the correct region and measurement unit.','Interpreting the estimate','With a calculated band of 32 inches and a 35-inch bust, the difference is 3 inches. This can suggest 32C in US sizing. Fit varies by brand.'],
 'fuel-cost':['Match the fuel price unit to your economy setting.','Cost of a drive','300 miles at 30 US mpg requires 10 US gallons. At $3.50 per gallon that costs $35 before other expenses.'],
 mileage:['Enter the trip distance and the rate that applies to you.','Distance plus expenses','100 miles at an example rate of $0.70 per mile gives $70. Add $10 in tolls for $80 total.'],
 keypad:['Use the angle setting for trigonometry. AC clears the calculation.','Keypad examples','Standard: 7 × 9 = 63. Scientific: in DEG mode, sin(30) = 0.5. In RAD mode, sin(π ÷ 6) gives the same result.']
};
export function withHelp(html) {
 return html.replace('<!-- NUMZYRA_PERCENT -->',renderPercent()).replace(/<div class="calc-panel[^"]*"[^>]*>/g,tag=>{
   const id=tag.match(/\bid="sec-([\w-]+)-calc"/)?.[1] || (tag.startsWith('<div class="calc-panel" style="max-width: 760px')?'keypad':'');
   if(id==="pct"||!Object.hasOwn(notes,id))return tag;
   const [tip,label,step]=notes[id];
   return tag+'<aside class="nz-explain"><p>'+tip+'</p><details><summary>Example: '+label+'</summary><p>'+step+'</p></details></aside>';
 });
}
