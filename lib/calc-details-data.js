/**
 * Domain-specific descriptions, verified formulas, worked examples, authentic FAQs,
 * and related calculator links for every standard/generic calculator page.
 * Single source of truth used by lib/calculator-seo.js (metadata & JSON-LD)
 * and lib/template.js (visible SSR educational content).
 */

export const CALC_DETAILS_DATA = {
  'sec-roi-calc': {
    title: 'ROI & Profit Margin Calculator – Net Gain & CAGR',
    name: 'ROI & Profit Margin Calculator',
    description: 'Calculate Return on Investment (ROI %), net profit margin, and profit multiplier from your invested cost and final return in seconds.',
    formulaName: 'Return on Investment & Net Margin',
    formulaExpr: 'ROI (%) = ((Returned − Invested) / Invested) × 100 | Margin (%) = ((Returned − Invested) / Returned) × 100',
    formulaExplanation: 'Net Profit equals Total Returned minus Amount Invested. ROI expresses profit relative to initial cost, while Profit Margin expresses profit relative to total revenue or final payout.',
    workedExample: 'Investing $10,000 and receiving $12,500 produces a Net Profit of $2,500, an ROI of 25.00% ($2,500 ÷ $10,000), and a Profit Margin of 20.00% ($2,500 ÷ $12,500).',
    howToSteps: [
      'Enter your Initial Amount Invested (original capital or cost basis).',
      'Enter the Total Return / Revenue Generated (final payout or gross proceeds).',
      'Review Net Profit, ROI percentage, and Gross Profit Margin, or click any value card to copy it.'
    ],
    practicalNote: 'Remember that simple ROI measures total return without accounting for how many months or years you held the asset; compare annualized returns for multi-year timelines.',
    related: ['sec-sip-calc', 'sec-general-loan-calc', 'sec-inflation-calc', 'sec-disc-calc'],
    faqs: [
      { q: 'What is the difference between ROI and profit margin?', a: 'ROI divides net profit by the initial amount invested, measuring capital efficiency. Profit margin divides net profit by final revenue returned, showing how much of every dollar earned is profit.' },
      { q: 'Can ROI be negative?', a: 'Yes. If the amount returned is lower than the initial investment, net profit and ROI are negative, showing the percentage capital loss.' },
      { q: 'How do I calculate ROI over multiple years?', a: 'To compare investments held for different durations, divide ending value by starting value, raise to 1/years, and subtract 1 to get Compound Annual Growth Rate (CAGR).' }
    ]
  },
  'sec-sip-calc': {
    title: 'SIP Investment Calculator – Mutual Fund Wealth Estimator',
    name: 'SIP Investment Calculator',
    description: 'Project future mutual fund SIP value, total invested principal, and estimated compounding wealth gain across monthly contributions.',
    formulaName: 'Systematic Investment Plan Future Value',
    formulaExpr: 'FV = P × [((1 + r)^n − 1) / r] × (1 + r)',
    formulaExplanation: 'Where P is the monthly SIP deposit, r is the expected monthly rate of return (annual return ÷ 12 ÷ 100), and n is the total number of monthly installments.',
    workedExample: 'Investing 10,000 per month at 12% expected annual return for 10 years (120 months) invests 12,00,000 total and projects roughly 23,23,391 at maturity (11,23,391 estimated gain).',
    howToSteps: [
      'Set your Monthly SIP Contribution using the numeric field or active header currency selector.',
      'Enter the Expected Annual Return Rate (%) and investment Time Period in years.',
      'Compare Total Amount Invested against Estimated Returns and projected Final Maturity Value.'
    ],
    practicalNote: 'Because Systematic Investment Plans invest at the start of each period cleanly, longer horizons allow reinvested earnings to exceed cumulative out-of-pocket contributions.',
    related: ['sec-roi-calc', 'sec-inflation-calc', 'sec-general-loan-calc', 'sec-salary-calc'],
    faqs: [
      { q: 'Does an SIP earn compound returns?', a: 'Yes. Each monthly installment compounds for the remaining investment duration, so longer holding periods amplify wealth growth disproportionately.' },
      { q: 'Are mutual fund SIP returns guaranteed?', a: 'No. Actual market-linked equity or hybrid returns vary over time; the annual rate input lets you model conservative, moderate, or historical scenarios.' },
      { q: 'What happens if I increase my monthly SIP amount each year?', a: 'Stepping up your monthly SIP annually (for example, by 10%) compounds additional contributions earlier and significantly raises your final maturity corpus.' }
    ]
  },
  'sec-disc-calc': {
    title: 'Sale Price Discount & Tax Calculator',
    name: 'Sale Price Discount Calculator',
    description: 'Find exact savings, stacked coupon final price, and optional sales tax total from any original retail price and percent discount.',
    formulaName: 'Discount & Final Checkout Price',
    formulaExpr: 'Sale Price = Original × (1 − d/100) × (1 − c/100); Final Total = Sale Price × (1 + t/100)',
    formulaExplanation: 'Where d is the primary discount percent, c is an optional extra coupon discount applied sequentially, and t is sales tax or GST added after discounts.',
    workedExample: 'A $120.00 item at 25% off saves $30.00 for a $90.00 subtotal. Adding 8% sales tax ($7.20) yields a final total of $97.20.',
    howToSteps: [
      'Enter the Original Item Price before markdowns.',
      'Input the Primary Discount (%) and an optional Additional Promo / Coupon (%) stacked after the first reduction.',
      'Optionally select a US State Sales Tax Preset or enter your local Sales Tax Rate (%) to compute checkout totals.'
    ],
    practicalNote: 'Double-checking stacked coupon order is unnecessary in multiplication: taking 25% off then 10% off yields the same subtotal as 10% off then 25% off (67.5% of original price).',
    related: ['sec-roi-calc', 'sec-pct-calc', 'sec-general-loan-calc', 'sec-inflation-calc'],
    faqs: [
      { q: 'Are two discounts added together or applied sequentially?', a: 'Retailers apply stacked coupons sequentially: a 25% store discount followed by a 10% coupon reduces $100 to $75 and then to $67.50 (a 32.5% total reduction, not 35%).' },
      { q: 'Is sales tax calculated before or after discounts?', a: 'Standard store checkout calculates sales tax on the discounted net selling price rather than the original tag price.' },
      { q: 'How do you find the original price from a sale price?', a: 'Divide the discounted sale price by (1 − discount%/100). For example, if a jacket is $75 after 25% off, the original price was $75 ÷ 0.75 = $100.' }
    ]
  },
  'sec-pregnancy-weight-calc': {
    title: 'Pregnancy Weight Gain Calculator (IOM Targets)',
    name: 'Pregnancy Weight Gain Calculator',
    description: 'Estimate recommended gestational weight gain ranges by week and pre-pregnancy BMI based on Institute of Medicine (IOM) guidelines.',
    formulaName: 'Pre-Pregnancy BMI & IOM Gain Target',
    formulaExpr: 'BMI = Weight (kg) / Height (m)²',
    formulaExplanation: 'Recommended total gain depends on pre-pregnancy BMI category (Underweight <18.5: 28–40 lbs, Normal 18.5–24.9: 25–35 lbs, Overweight 25–29.9: 15–25 lbs, Obese ≥30: 11–20 lbs for singleton pregnancies).',
    workedExample: 'A singleton pregnancy starting at BMI 22.0 (Normal weight) maps to an IOM recommended total gain of 25–35 lbs (about 0.8–1.0 lb per week in the second and third trimesters).',
    howToSteps: [
      'Select Pregnancy Type (Singleton vs. Twins) and choose Metric or Imperial measurement units.',
      'Enter Pre-Pregnancy Weight, Height, Current Weight, and Current Gestational Week (1 to 40).',
      'Compare your cumulative gain so far against the recommended Institute of Medicine (IOM) target range for your week.'
    ],
    practicalNote: 'IOM recommendations serve as statistical reference bands; individual hydration, prenatal nutrition, and blood-pressure monitoring require clinical review by your healthcare provider.',
    related: ['sec-ovulation-calc', 'sec-period-calc', 'sec-protein-calc', 'sec-bsa-calc'],
    faqs: [
      { q: 'How is pregnancy weight gain distributed across tissues?', a: 'Near full term, typical weight gain includes the baby, placenta, amniotic fluid, increased blood volume, uterine/breast tissue growth, and maternal energy reserves.' },
      { q: 'Are these targets valid for twins or medical conditions?', a: 'Twin and higher-order pregnancies follow higher IOM gain ranges, and personal targets should always be reviewed with your OB-GYN or midwife.' },
      { q: 'How much weight is typically gained during the first trimester?', a: 'Most singleton pregnancies gain about 1 to 4.5 lbs (0.5 to 2 kg) total in the first trimester before shifting to a steadier weekly rate in trimesters two and three.' }
    ]
  },
  'sec-ovulation-calc': {
    title: 'Ovulation Calculator – Fertile Window Estimator',
    name: 'Ovulation Calculator',
    description: 'Estimate your most fertile days and next expected ovulation date from the first day of your last period and typical cycle length.',
    formulaName: 'Luteal-Adjusted Ovulation Estimation',
    formulaExpr: 'Ovulation Day = First Day of LMP + (Cycle Length − Luteal Phase Length)',
    formulaExplanation: 'With a standard 14-day luteal phase, ovulation typically occurs around Cycle Length minus 14 days. The 6-day fertile window spans the 5 days leading up to and including ovulation day.',
    workedExample: 'For a 28-day cycle with a 14-day luteal phase starting on Day 1, ovulation is estimated on Day 14, with the fertile window spanning Cycle Days 9 through 14.',
    howToSteps: [
      'Pick the First Day of Last Menstrual Period from the calendar input.',
      'Adjust your Average Menstrual Cycle Length (days) and Luteal Phase Length (default 14 days).',
      'Review the highlighted fertile window dates, predicted ovulation day, and next expected cycle start.'
    ],
    practicalNote: 'Calendar estimation assumes steady cycle regularity and should not be used alone as contraception without guidance from a qualified clinician.',
    related: ['sec-period-calc', 'sec-pregnancy-weight-calc', 'sec-bf-calc', 'sec-bsa-calc'],
    faqs: [
      { q: 'What biological signs accompany ovulation?', a: 'Common indicators include clear, stretchy cervical mucus, a positive LH urine ovulation test 24–36 hours prior, and a slight post-ovulatory basal body temperature rise.' },
      { q: 'Can cycle stress shift my ovulation date?', a: 'Yes. Illness, travel, sleep loss, or hormonal variation commonly shifts ovulation by several days, so calendar estimates work best alongside ovulation tests or cycle tracking.' },
      { q: 'Which days make up the fertile window?', a: 'The fertile window spans roughly 6 days: the 5 days leading up to ovulation plus ovulation day itself, peaking during the 2 days right before release.' }
    ]
  },
  'sec-period-calc': {
    title: 'Period Calculator – Next Menstrual Cycle Forecast',
    name: 'Period Calculator',
    description: 'Forecast upcoming menstrual start dates and cycle windows privately from your last period date, cycle length, and bleeding duration.',
    formulaName: 'Cycle Interval Forecasting',
    formulaExpr: 'Next Period Start = Last Period Start + Average Cycle Length (Days)',
    formulaExplanation: 'Repeatedly adds your average cycle length (typically 21–35 days in adults) to project upcoming cycles, bleeding windows, and estimated mid-cycle phases.',
    workedExample: 'With a 28-day cycle and 5-day period starting May 1, the following period is estimated to begin May 29 and run through June 2.',
    howToSteps: [
      'Select the First Day of Last Period on the date picker.',
      'Set your Average Menstrual Cycle Length and Period Bleeding Duration in days.',
      'Read projected bleeding windows across upcoming cycles privately without creating an account.'
    ],
    practicalNote: 'Tracking three or more consecutive start dates improves your personal cycle-length average over time.',
    related: ['sec-ovulation-calc', 'sec-pregnancy-weight-calc', 'sec-protein-calc', 'sec-bsa-calc'],
    faqs: [
      { q: 'What cycle variation from month to month is typical?', a: 'Cycle variations of 2 to 4 days are common in healthy adults; persistent cycle irregularity outside 21–35 days is worth discussing with a clinician.' },
      { q: 'Why does luteal phase stay more consistent than follicular phase?', a: 'Cycle length changes mostly reflect timing variations before ovulation, whereas the post-ovulation luteal phase typically remains close to 12–16 days.' },
      { q: 'How do I estimate my next period if my cycle is irregular?', a: 'Track 3 to 6 consecutive cycles and use your average length for a baseline estimate, noting your shortest and longest cycle dates as the likely range.' }
    ]
  },
  'sec-protein-calc': {
    title: 'Daily Protein Calculator – Grams by Weight & Goal',
    name: 'Protein Calculator',
    description: 'Calculate recommended daily protein intake in grams and per-meal targets for fat loss, muscle building, or active maintenance.',
    formulaName: 'Weight-Based Protein Intake',
    formulaExpr: 'Daily Protein (g) = Body Weight (kg) × Activity Multiplier (g/kg)',
    formulaExplanation: 'Applies sports-nutrition multipliers from general RDA (0.8 g/kg) up to endurance, maintenance, and hypertrophy ranges (1.2–2.2 g/kg) divided across daily meals.',
    workedExample: 'A 75 kg (165 lb) person aiming for strength hypertrophy at 1.8 g/kg needs 135 grams of protein daily, or about 34 grams across 4 meals.',
    howToSteps: [
      'Switch between Kilograms (kg) and Pounds (lbs) and enter your Body Weight.',
      'Choose an Activity Level & Muscle Goal matching ISSN guidelines (sedentary, maintenance, endurance, fat loss, or hypertrophy).',
      'Select your Daily Meal Frequency to see total grams/day, calories from protein, and per-meal distribution.'
    ],
    practicalNote: 'Active adults with higher body fat can substitute target weight or estimated lean mass to avoid overestimating daily protein grams.',
    related: ['sec-bf-calc', 'sec-bsa-calc', 'sec-pregnancy-weight-calc', 'sec-pct-calc'],
    faqs: [
      { q: 'How much protein per meal supports muscle protein synthesis?', a: 'Distributing daily protein across 3 to 5 meals supplying roughly 25–40 grams each provides consistent amino acid availability for muscle repair.' },
      { q: 'Should protein targets use total body weight or lean mass?', a: 'Individuals at higher body-fat levels often calculate protein from goal weight or estimated lean mass rather than current total weight.' },
      { q: 'Does plant protein count toward my daily target?', a: 'Yes. Legumes, tofu, tempeh, dairy, eggs, fish, poultry, and grains all count; combining varied plant proteins across meals supplies all essential amino acids.' }
    ]
  },
  'sec-bsa-calc': {
    title: 'Body Surface Area (BSA) Calculator – Mosteller & Du Bois',
    name: 'Body Surface Area (BSA) Calculator',
    description: 'Compute adult or pediatric Body Surface Area (BSA) in square meters using standard Mosteller, Du Bois, and Haycock clinical equations.',
    formulaName: 'Mosteller BSA Formula',
    formulaExpr: 'BSA (m²) = √[(Height (cm) × Weight (kg)) / 3600]',
    formulaExplanation: 'Mosteller is widely favored for rapid calculation; Du Bois (0.007184 × W^0.425 × H^0.725) and Haycock formulas provide clinical cross-checks.',
    workedExample: 'For height 175 cm and weight 70 kg, Mosteller BSA equals √(12,250 / 3,600) = √3.4028 ≈ 1.84 m².',
    howToSteps: [
      'Toggle Metric (cm / kg) or Imperial (ft/in / lbs) units.',
      'Enter patient or personal Height and Body Weight cleanly.',
      'Compare Mosteller BSA alongside Du Bois and Haycock clinical cross-checks in m².'
    ],
    practicalNote: 'BSA is an informational anthropometric equation; clinical medication or oncology dosing must always be verified directly by a licensed healthcare professional.',
    related: ['sec-bf-calc', 'sec-protein-calc', 'sec-pregnancy-weight-calc', 'sec-root-calc'],
    faqs: [
      { q: 'What is a typical adult Body Surface Area?', a: 'The clinical reference adult BSA used in renal clearance comparisons is 1.73 m², while typical adults measure around 1.6 m² to 2.0 m².' },
      { q: 'Why do Mosteller and Du Bois formulas give slightly different numbers?', a: 'Each regression formula was fitted on different sample cohorts; they usually agree within ~1% to 2% for average adult proportions.' },
      { q: 'Why is BSA used instead of body weight for some medical dosages?', a: 'Many physiological functions like cardiac output, metabolic rate, and drug clearance correlate more closely with body surface area than with total body weight alone.' }
    ]
  },
  'sec-pct-calc': {
    title: 'Percentage Calculator with Steps: Change & Difference',
    name: 'Percentage Calculator',
    description: 'Find a percentage of a number, percent change or difference. Work backwards from a discount, calculate marks and see the formula with your numbers.',
    formulaName: 'Which percentage formula should I use?',
    formulaExpr: 'Part = whole × rate ÷ 100 | Rate = part ÷ whole × 100 | Whole = part × 100 ÷ rate',
    formulaExplanation: 'For percentage change, compare the difference with the starting value. For percentage difference, neither value comes first, so compare the gap with the average of two non-negative values.',
    workedExample: 'A town drops from 20,000 to 18,000 people. It loses 2,000 out of the original 20,000, so the decrease is 10%. To return to 20,000 it needs 2,000 ÷ 18,000 × 100 ≈ 11.11% growth.',
    howToSteps: [
      'Choose Percent of a number for a part, What percent for a share or Find the whole for a missing total.',
      'For a before-and-after comparison, choose Percent change. Enter the starting amount first, then the new amount.',
      'Read the formula below the result. Use example replaces both fields with sample values; Clear empties them.'
    ],
    practicalNote: 'A zero starting amount has no defined percentage change. For negative starting values, this calculator divides by the magnitude of the starting amount. A rise from −10 to −5 is shown as +50%.',
    related: ['sec-ratio-calc', 'sec-disc-calc', 'sec-roi-calc', 'sec-grade-calc'],
    faqs: [
      { q: 'How do I reverse a discount?', a: 'Divide the sale price by the fraction left after the discount. If you paid 85 after 15% off, divide 85 by 0.85 to recover 100.' },
      { q: 'How do I calculate my marks percentage?', a: 'Divide marks earned by total possible marks and multiply by 100. For example, 432 out of 500 is 86.4%.' },
      { q: 'What is the difference between percentage change and percentage points?', a: 'Percentage change measures relative growth between two values, whereas percentage points measure the raw arithmetic difference between two percentages (e.g., 5% to 7% is +2 percentage points or a +40% relative rise).' },
      { q: 'Why does percentage increase then equal decrease not return to the start?', a: 'A 20% increase on 100 gives 120, and a 20% decrease on 120 subtracts 24 to leave 96 because the second percentage applies to a larger base.' },
      { q: 'How do you convert a decimal or fraction into a percentage?', a: 'Multiply the decimal (or numerator ÷ denominator) by 100 and append %. For example, 3 ÷ 8 = 0.375, which equals 37.5%.' }
    ]
  },
  'sec-gcd-calc': {
    title: 'GCD & LCM Integer Solver – Euclidean Algorithm',
    name: 'GCD & LCM Solver',
    description: 'Find both the Greatest Common Divisor (GCD) and Least Common Multiple (LCM) of two or more positive integers simultaneously.',
    formulaName: 'Euclidean GCD & Product Identity',
    formulaExpr: 'gcd(a, b) = gcd(b, a mod b); lcm(a, b) = |a × b| / gcd(a, b)',
    formulaExplanation: 'Applies repeated Euclidean remainder division across a list of integers to extract the largest shared divisor and smallest common multiple.',
    workedExample: 'For the integer set 24, 36, 60: every value is divisible by 12 (GCD = 12), and the smallest shared positive multiple is 360 (LCM = 360).',
    howToSteps: [
      'Type two or more positive whole integers separated by commas or spaces.',
      'Click Calculate (or adjust numbers live) to run Euclidean division across the entire set.',
      'Read both the Greatest Common Divisor (GCD) and Least Common Multiple (LCM) simultaneously.'
    ],
    practicalNote: 'Note that while GCD(a, b) × LCM(a, b) = a × b holds for two integers, sets of three or more numbers must be evaluated pairwise rather than dividing the full product by the overall GCD.',
    related: ['sec-gcf-calc', 'sec-lcm-calc', 'sec-factor-calc', 'sec-ratio-calc'],
    faqs: [
      { q: 'How are GCD and LCM mathematically connected?', a: 'For any two positive integers a and b, multiplying their GCD and LCM always equals the product of the numbers themselves: GCD(a, b) × LCM(a, b) = a × b.' },
      { q: 'What does GCD = 1 mean?', a: 'When two integers have a GCD of 1, they share no prime factors and are called coprime or relatively prime.' },
      { q: 'Can you calculate the GCD and LCM of more than two numbers?', a: 'Yes. Compute iteratively from left to right: GCD(a, b, c) = GCD(GCD(a, b), c) and LCM(a, b, c) = LCM(LCM(a, b), c).' }
    ]
  },
  'sec-stats-calc': {
    title: 'Statistics Calculator – Mean, Median, Mode & SD',
    name: 'Statistics & Data Analyzer',
    description: 'Compute count, sum, mean, median, mode, range, and sample or population variance and standard deviation from any comma-separated dataset.',
    formulaName: 'Mean & Standard Deviation',
    formulaExpr: 'x̄ = (Σx_i) / n | s = √[Σ(x_i − x̄)² / (n − 1)]',
    formulaExplanation: 'Population standard deviation divides squared deviations by n, while sample standard deviation uses Bessel’s correction (n − 1) for unbiased sample spread.',
    workedExample: 'For 10, 20, 30, 40, 50: Mean = 30, Median = 30, Range = 40, Population SD = √200 ≈ 14.14, and Sample SD = √250 ≈ 15.81.',
    howToSteps: [
      'Paste or type numeric observations separated by commas, spaces, or line breaks.',
      'Verify the parsed Count (n) and Sum so no stray non-numeric character shifts the dataset.',
      'Inspect Mean, Median, Mode, Min/Max Range, Sample Standard Deviation (n−1), and Population Standard Deviation (n).'
    ],
    practicalNote: 'Comparing Mean against Median quickly indicates data skewness: when Mean sits noticeably higher than Median, large high-end values are pulling the average up.',
    related: ['sec-pct-calc', 'sec-gpa-calc', 'sec-grade-calc', 'sec-root-calc'],
    faqs: [
      { q: 'When should I use sample vs. population standard deviation?', a: 'Use sample standard deviation (n − 1) when your dataset is a subset drawn from a larger population, and population standard deviation (n) when you hold every data point in the entire group.' },
      { q: 'When is median better than mean?', a: 'Median resists extreme outliers (such as skewed incomes or test scores), whereas mean shifts toward unusually large or small values.' },
      { q: 'What is the interquartile range (IQR)?', a: 'IQR equals Q3 minus Q1, measuring the spread of the middle 50% of a sorted dataset and resisting distortion from extreme outliers.' }
    ]
  },
  'sec-binary-calc': {
    title: 'Binary Calculator – Base-2 Arithmetic & Bitwise Ops',
    name: 'Binary Calculator',
    description: 'Perform binary addition, subtraction, multiplication, division, and bitwise AND/OR/XOR operations with instant decimal and hex conversions.',
    formulaName: 'Positional Base-2 Representation',
    formulaExpr: 'Decimal Value = Σ b_i × 2^i (for bits b_i ∈ {0, 1})',
    formulaExplanation: 'Each binary bit multiplies by a power of two from right (2⁰) to left, supporting standard arithmetic and bit-by-bit Boolean logic.',
    workedExample: '1010₂ (10 in decimal) + 0110₂ (6 in decimal) = 10000₂ (16 in decimal, or 10₁₆ in hexadecimal).',
    howToSteps: [
      'Enter the First Binary Value using only 0 and 1 digits.',
      'Pick an Operation: Add (+), Subtract (−), Multiply (×), Divide (÷), or Bitwise AND, OR, XOR.',
      'Enter the Second Binary Value and inspect the Binary result alongside instant Decimal and Hexadecimal equivalents.'
    ],
    practicalNote: 'Bitwise operators evaluate each aligned bit column independently without carry propagation, making them ideal for subnet masks and permission flags.',
    related: ['sec-hex-calc', 'sec-log-calc', 'sec-sci-notation-calc', 'box-sci-mode'],
    faqs: [
      { q: 'How do you convert a binary number to decimal?', a: 'Multiply each digit (0 or 1) by 2 raised to its zero-based position from right to left, then add all resulting powers of 2 together.' },
      { q: 'What is the difference between arithmetic addition and bitwise XOR?', a: 'Binary addition carries 1 into the next bit position when 1 + 1 occurs, whereas bitwise XOR compares each bit independently and outputs 1 only when two bits differ.' },
      { q: 'What is the maximum decimal value of an 8-bit unsigned binary number?', a: 'An 8-bit unsigned integer (11111111₂) holds 2⁸ − 1 = 255, representing 256 distinct values from 0 through 255.' }
    ]
  },
  'sec-hex-calc': {
    title: 'Hexadecimal Calculator – Base-16 Math & Converter',
    name: 'Hex Calculator',
    description: 'Add, subtract, multiply, or divide hexadecimal values and convert base-16 numbers to decimal and binary instantly.',
    formulaName: 'Positional Base-16 Representation',
    formulaExpr: 'Decimal Value = Σ d_i × 16^i (digits 0–9, A=10 … F=15)',
    formulaExplanation: 'Hexadecimal packs 4 binary bits (a nibble) into each single hex character (0–9, A–F), making memory addresses and RGB color codes compact to read.',
    workedExample: '2F₁₆ equals (2 × 16¹) + (15 × 16⁰) = 32 + 15 = 47 in decimal, or 0010 1111 in binary.',
    howToSteps: [
      'Enter the First Hex Value using hexadecimal characters 0–9 and A–F (with or without 0x prefix).',
      'Select Addition, Subtraction, Multiplication, or Integer Division.',
      'Enter the Second Hex Value to view Base-16 output plus automatic Decimal and Binary conversions.'
    ],
    practicalNote: 'Each hexadecimal digit maps cleanly to 4 bits (e.g., F = 1111₂), letting you inspect memory offsets or RGB color channels without binary bloat.',
    related: ['sec-binary-calc', 'sec-sci-notation-calc', 'sec-log-calc', 'box-sci-mode'],
    faqs: [
      { q: 'Why do programmers prefer hexadecimal over raw binary?', a: 'Because 16 = 2⁴, every single hexadecimal digit represents exactly 4 binary bits cleanly, shortening 32-bit or 64-bit values by 4x.' },
      { q: 'Are hexadecimal letters case-sensitive?', a: 'No. Uppercase A–F and lowercase a–f represent the exact same values 10 through 15.' },
      { q: 'How many binary bits equal one hexadecimal digit?', a: 'Exactly 4 binary bits (one nibble) map to a single hex digit from 0 to F, making conversions between binary and hex fast and lossless.' }
    ]
  },
  'sec-half-life-calc': {
    title: 'Half-Life Calculator – Exponential Decay & Constant',
    name: 'Half-Life Calculator',
    description: 'Calculate remaining quantity after elapsed time, decay constant (λ), and mean lifetime using the exponential half-life formula.',
    formulaName: 'Radioactive & Exponential Decay',
    formulaExpr: 'N(t) = N₀ × (1/2)^(t / t₁/₂) | λ = ln(2) / t₁/₂',
    formulaExplanation: 'Where N₀ is the initial quantity, t is elapsed time, t₁/₂ is one half-life period in the same time units, and λ is the decay constant.',
    workedExample: 'Starting with N₀ = 100 g and half-life t₁/₂ = 5 years, after t = 15 years (3 half-lives), remaining mass equals 100 × (0.5)³ = 12.5 g.',
    howToSteps: [
      'Enter the Initial Quantity (N₀) in grams, Becquerels, milligrams, or sample units.',
      'Provide the Half-Life Period (t₁/₂) and Elapsed Time (t) using the exact same time unit (years, days, or hours).',
      'Read Remaining Quantity N(t), Percentage Decayed, Decay Constant (λ), and Mean Lifetime (τ).'
    ],
    practicalNote: 'Mean lifetime τ = 1/λ ≈ 1.4427 × t₁/₂ represents the average lifespan of an individual decaying particle before decay.',
    related: ['sec-log-calc', 'sec-sci-notation-calc', 'sec-root-calc', 'box-sci-mode'],
    faqs: [
      { q: 'Does remaining quantity ever reach exact zero mathematically?', a: 'No. Exponential decay halves the remaining amount over each half-life interval asymptotically, approaching zero without reaching exact zero algebraically.' },
      { q: 'Must time t and half-life t₁/₂ share the same unit?', a: 'Yes. Both t and t₁/₂ must be expressed in the same units (both years, both days, or both seconds) for the exponent t / t₁/₂ to stay unitless.' },
      { q: 'How much material remains after 3 half-lives?', a: 'Each half-life halves the amount: after 1 half-life 50% remains, after 2 half-lives 25% remains, and after 3 half-lives 12.5% (1/8) remains.' }
    ]
  },
  'sec-log-calc': {
    title: 'Log Calculator – Base-10, Natural (ln) & Custom Base',
    name: 'Logarithm Calculator',
    description: 'Solve common logarithms (log₁₀), natural logarithms (ln), binary logs (log₂), and arbitrary custom-base logarithms using change of base.',
    formulaName: 'Logarithm Change-of-Base Identity',
    formulaExpr: 'log_b(x) = ln(x) / ln(b) (valid for x > 0, b > 0, b ≠ 1)',
    formulaExplanation: 'A logarithm answers what exponent base b must be raised to in order to produce x: b^y = x ⇔ y = log_b(x).',
    workedExample: 'log₁₀(1000) = 3 because 10³ = 1000; log₂(32) = 5 because 2⁵ = 32; ln(e²) = 2.',
    howToSteps: [
      'Enter a strictly positive Number / Argument (x > 0).',
      'Pick Base 10 (common log), Base e (natural log ln), Base 2 (binary log), or Custom Base (b > 0, b ≠ 1).',
      'View the computed exponent plus automatic cross-comparisons across common, natural, and binary log scales.'
    ],
    practicalNote: 'Inputs of 0 or negative numbers are outside the real logarithm domain; keep base b ≠ 1 because 1 raised to any power stays 1.',
    related: ['sec-half-life-calc', 'sec-root-calc', 'sec-sci-notation-calc', 'box-sci-mode'],
    faqs: [
      { q: 'Why are logarithms undefined for zero or negative real numbers?', a: 'For any positive real base b > 0, raising b to any real power y always produces a strictly positive value, so log_b(x) has no real solution when x ≤ 0.' },
      { q: 'What is the difference between log and ln?', a: 'In standard notation, log(x) usually means base 10 (common logarithm), while ln(x) always means base e ≈ 2.71828 (natural logarithm).' },
      { q: 'What is the change-of-base formula for logarithms?', a: 'For any valid base b, log_b(x) = ln(x) / ln(b) = log₁₀(x) / log₁₀(b), allowing you to compute any base logarithm using ln or log₁₀.' }
    ]
  },
  'sec-ratio-calc': {
    title: 'Ratio & Proportion Calculator – Simplify A:B = C:D',
    name: 'Ratio Calculator',
    description: 'Simplify whole-number ratios (A:B), scale ratios proportionally, and solve missing terms in A:B = C:D proportions cleanly.',
    formulaName: 'Ratio Simplification & Cross-Multiplication',
    formulaExpr: 'Simplified Ratio = (A/gcd) : (B/gcd) | A / B = C / D ⇒ D = (B × C) / A',
    formulaExplanation: 'Divides both sides of a ratio by their greatest common divisor to reduce it to lowest terms, or cross-multiplies proportions to solve an unknown side.',
    workedExample: 'Scaling a 16:9 aspect ratio to a known width C = 1920 solves height D = (9 × 1920) ÷ 16 = 1080.',
    howToSteps: [
      'Enter values into the A : B ratio fields to simplify integer ratios cleanly via GCD.',
      'Or fill three of the four A : B = C : D proportion fields and leave the unknown side blank to solve by cross-multiplication.',
      'Inspect simplified lowest terms, decimal multiplier, and aspect ratio percentage cleanly.'
    ],
    practicalNote: 'Simplifying screen resolutions (like 3840 × 2160 → 16 : 9) uses the exact same GCD reduction as scaling cooking recipes or concrete mixes.',
    related: ['sec-pct-calc', 'sec-gcd-calc', 'sec-gcf-calc', 'sec-area-calc'],
    faqs: [
      { q: 'How do you simplify a ratio to lowest integer terms?', a: 'Find the greatest common divisor (GCD) of both numbers and divide each term by that GCD (for example, 1920:1080 simplifies by GCD 120 to 16:9).' },
      { q: 'Can ratios compare values with different units?', a: 'Before reducing a ratio like 2 feet : 8 inches to a pure scale factor, convert both measurements into the same unit (24 in : 8 in = 3:1).' },
      { q: 'How do you check if two ratios form a valid proportion?', a: 'Cross-multiply the terms: A:B = C:D is a true proportion if and only if A × D equals B × C.' }
    ]
  },
  'sec-root-calc': {
    title: 'Root Calculator – Square, Cube & nth Roots',
    name: 'Root Calculator',
    description: 'Compute exact or decimal square roots (√x), cube roots (∛x), and general nth roots (ⁿ√x) for positive and negative odd roots.',
    formulaName: 'General nth Root Power Form',
    formulaExpr: 'ⁿ√x = x^(1/n) (for real odd roots of negative x: −|x|^(1/n))',
    formulaExplanation: 'Extracts the principal number whose nth power equals x, supporting fractional indices and odd-degree negative radicands.',
    workedExample: '√144 = 12, ∛27 = 3, ∛(−8) = −2, and ⁴√81 = 3.',
    howToSteps: [
      'Enter the Radicand (the number inside the radical sign, x).',
      'Set the Root Degree n (2 for square root, 3 for cube root, or any positive integer degree).',
      'Review the Calculated Root Value, exact Simplified Radical Form (such as 6√2 for √72), plus quick √x and ∛x readouts.'
    ],
    practicalNote: 'Even-degree roots require non-negative real radicands, whereas odd-degree roots cleanly extract real negative solutions.',
    related: ['sec-pythagorean-calc', 'sec-log-calc', 'sec-factor-calc', 'box-sci-mode'],
    faqs: [
      { q: 'Why does a negative number have a real cube root but no real square root?', a: 'Multiplying an odd number of negatives yields a negative ((−2)³ = −8), whereas squaring any real number always yields zero or positive.' },
      { q: 'What is the principal square root?', a: 'Although both 5 and −5 square to 25, the radical symbol √25 specifically denotes the non-negative principal root, +5.' },
      { q: 'How do you write an nth root as a fractional exponent?', a: 'Any nth root can be expressed as x^(1/n). For example, √x = x^0.5, ∛x = x^(1/3), and ⁴√x = x^0.25.' }
    ]
  },
  'sec-lcm-calc': {
    title: 'LCM Calculator – Least Common Multiple Solver',
    name: 'Least Common Multiple (LCM) Calculator',
    description: 'Calculate the Least Common Multiple (LCM) of multiple integers quickly using Euclidean GCD reduction and shared prime factorization.',
    formulaName: 'LCM via Euclidean GCD',
    formulaExpr: 'LCM(a, b) = |a × b| / GCD(a, b)',
    formulaExplanation: 'Iteratively computes pairwise LCM across every positive integer in your list, yielding the smallest positive integer divisible by all inputs.',
    workedExample: 'For 12 and 18: 12 = 2² × 3 and 18 = 2 × 3², so taking the highest prime powers gives 2² × 3² = 36 (equivalently (12 × 18) ÷ 6 = 36).',
    howToSteps: [
      'Enter two or more positive whole numbers separated by commas or spaces.',
      'Check the parsed list to confirm each integer is included cleanly.',
      'Read the final Least Common Multiple alongside prime-factor breakdown details.'
    ],
    practicalNote: 'To add unlike fractions such as 5/12 + 7/18 cleanly without oversized denominators, use LCM(12, 18) = 36 as your lowest common denominator.',
    related: ['sec-gcf-calc', 'sec-gcd-calc', 'sec-factor-calc', 'sec-ratio-calc'],
    faqs: [
      { q: 'Where is LCM used in everyday math?', a: 'LCM finds the lowest common denominator when adding or subtracting fractions and determines when repeating intervals synchronize.' },
      { q: 'Can the LCM ever be smaller than the largest input number?', a: 'No. Because LCM must be a positive multiple of every input integer, it is always greater than or equal to the largest input.' },
      { q: 'How do you find the LCM using prime factorization?', a: 'Factor each integer into primes, take the highest exponent of every prime appearing in any input, and multiply those prime powers together.' }
    ]
  },
  'sec-gcf-calc': {
    title: 'GCF / HCF Calculator – Greatest Common Factor',
    name: 'Greatest Common Factor (GCF) Calculator',
    description: 'Find the Greatest Common Factor (GCF / HCF) and shared positive divisors of two or more integers with prime-factor clarity.',
    formulaName: 'Euclidean GCF Reduction',
    formulaExpr: 'GCF(a, b) = GCF(b, a mod b) until remainder = 0',
    formulaExplanation: 'Repeatedly replaces the larger integer with its remainder modulo the smaller integer until the remainder reaches zero; the last non-zero divisor is the GCF.',
    workedExample: 'For 48 and 180: 180 mod 48 = 36, 48 mod 36 = 12, and 36 mod 12 = 0, so GCF(48, 180) = 12.',
    howToSteps: [
      'Type two or more positive integers separated by commas or spaces.',
      'Submit or update live to run iterative Euclidean remainder reduction.',
      'Inspect the Greatest Common Factor (GCF) alongside common factor breakdowns.'
    ],
    practicalNote: 'Dividing numerator and denominator by GCF(a, b) always reduces a fraction to irreducible lowest terms in a single step.',
    related: ['sec-lcm-calc', 'sec-gcd-calc', 'sec-factor-calc', 'sec-ratio-calc'],
    faqs: [
      { q: 'Is GCF the same thing as HCF and GCD?', a: 'Yes. Greatest Common Factor (GCF), Highest Common Factor (HCF), and Greatest Common Divisor (GCD) all refer to the largest positive integer dividing every number cleanly.' },
      { q: 'What is GCF useful for?', a: 'GCF simplifies fractions to lowest terms, reduces ratios, and finds equal group sizes when partitioning two or more quantities.' },
      { q: 'What is the GCF of two prime numbers?', a: 'Two distinct prime numbers share no common divisor larger than 1, so their GCF is always 1 (they are coprime).' }
    ]
  },
  'sec-sci-notation-calc': {
    title: 'Scientific Notation & E-Notation Converter',
    name: 'Scientific Notation Calculator',
    description: 'Convert decimals and large numbers into normalized scientific notation (a × 10^b), engineering notation (multiples of 10³), and E-notation.',
    formulaName: 'Normalized Scientific Form',
    formulaExpr: 'x = a × 10^b (where 1 ≤ |a| < 10 and b is an integer)',
    formulaExplanation: 'Shifts the decimal point b places left (positive exponent) or right (negative exponent) until the significand a has exactly one non-zero digit before the decimal.',
    workedExample: '1,234,500 normalizes to 1.2345 × 10⁶ (1.2345e+6), while 0.0045 normalizes to 4.5 × 10⁻³ (4.5e-3).',
    howToSteps: [
      'Enter any standard decimal (e.g., 0.00045 or 60220000) or E-notation string (such as 6.022e23).',
      'Review normalized Scientific Form (1 ≤ |a| < 10) immediately alongside Engineering Form (exponent divisible by 3).',
      'Copy expanded decimal output or E-notation directly for lab reports and spreadsheets.'
    ],
    practicalNote: 'Engineering notation keeps exponents aligned with SI prefixes like kilo (10³), mega (10⁶), milli (10⁻³), and micro (10⁻⁶).',
    related: ['sec-log-calc', 'sec-binary-calc', 'sec-hex-calc', 'box-sci-mode'],
    faqs: [
      { q: 'How does engineering notation differ from scientific notation?', a: 'Scientific notation keeps 1 ≤ |a| < 10 with any integer power b, whereas engineering notation restricts the power of 10 to multiples of 3 (kilo, mega, milli) so 1 ≤ |a| < 1000.' },
      { q: 'What does "e+6" mean in E-notation?', a: '"e+6" is shorthand for "times 10 to the power of +6", commonly used in calculators, spreadsheets, and programming languages.' },
      { q: 'How do you convert a small decimal like 0.00045 to scientific notation?', a: 'Move the decimal right until one nonzero digit leads (4.5) and use a negative exponent equal to the shifts: 0.00045 = 4.5 × 10⁻⁴.' }
    ]
  },
  'sec-volume-calc': {
    title: 'Volume Calculator – Cube, Sphere, Cylinder & Cone',
    name: '3D Volume Calculator',
    description: 'Find the volume of a cylinder, cone, sphere, cube or rectangular box. Enter dimensions in the same unit and check your answer with a worked example.',
    formulaName: '3D Solid Volume Equations',
    formulaExpr: 'Box = l·w·h | Cube = s³ | Cylinder = πr²h | Cone = ⅓πr²h | Sphere = ⁴⁄₃πr³',
    formulaExplanation: 'Applies exact Euclidean 3D geometry formulas to find internal space capacity in cubic inches, cubic feet, or cubic centimeters.',
    workedExample: 'A cylinder with radius r = 3 units and height h = 10 units has volume V = π × 3² × 10 = 90π ≈ 282.74 cubic units.',
    howToSteps: [
      'Pick your target solid from the Select 3D Shape dropdown (Cube, Rectangular Box, Sphere, Cylinder, or Cone).',
      'Enter radius, height, length, or width measurements using consistent linear units (cm, in, ft, or m).',
      'Read total Volume in cubic units immediately—if inputs are inches, output is cubic inches.'
    ],
    practicalNote: 'Keep linear measurements consistent across every input field before calculating, then divide cubic inches by 231 to convert to US liquid gallons.',
    related: ['sec-surface-area-calc', 'sec-area-calc', 'sec-circle-calc', 'sec-density-calc'],
    faqs: [
      { q: 'How does a cone’s volume compare to a cylinder of equal base and height?', a: 'A cone holds exactly one-third (1/3) the volume of a cylinder sharing the identical radius r and perpendicular height h.' },
      { q: 'How do you convert cubic feet to US gallons?', a: 'Multiply cubic feet by approximately 7.48052 to obtain US liquid gallons (or cubic meters by 1,000 for liters).' },
      { q: 'How many liters are in one cubic meter?', a: 'One cubic meter (1 m³) equals exactly 1,000 liters (and 1 liter equals 1,000 cubic centimeters, cm³).' }
    ]
  },
  'sec-area-calc': {
    title: 'Area Calculator – Circle, Triangle, Rectangle & Trapezoid',
    name: '2D Area Calculator',
    description: 'Calculate 2D surface area for rectangles, triangles, circles, trapezoids, parallelograms, and sectors instantaneously.',
    formulaName: '2D Planar Area Formulas',
    formulaExpr: 'Rect = w·h | Triangle = ½·b·h | Circle = πr² | Trapezoid = ½(a + b)h',
    formulaExplanation: 'Evaluates enclosed planar space in square units from width, base, perpendicular height, or radius.',
    workedExample: 'A triangle with base b = 10 m and height h = 6 m has area 0.5 × 10 × 6 = 30 m²; a circle of radius 5 m has area π × 25 ≈ 78.54 m².',
    howToSteps: [
      'Select your 2D planar shape (Rectangle, Triangle, Circle, Trapezoid, Parallelogram, or Sector).',
      'Enter the requested lengths, perpendicular height, radius, or angle in matching linear units.',
      'View enclosed surface Area in square units cleanly without manual unit squaring.'
    ],
    practicalNote: 'When estimating flooring, tile, or turf coverage, convert inches into feet first (÷ 12) or divide square inches by 144 to obtain square feet.',
    related: ['sec-circle-calc', 'sec-surface-area-calc', 'sec-volume-calc', 'sec-right-triangle-calc'],
    faqs: [
      { q: 'Why does trapezoid area average its two parallel bases?', a: 'Two identical trapezoids placed side-by-side form a parallelogram of base (a + b) and height h, so one trapezoid is half that product: ½(a + b)h.' },
      { q: 'Does height in a triangle have to be vertical?', a: 'Height must always be measured perpendicular (at 90°) to the chosen base side.' },
      { q: 'How many square feet are in one acre?', a: 'One US acre equals exactly 43,560 square feet, which is roughly 4,046.86 square meters.' }
    ]
  },
  'sec-distance-calc': {
    title: 'Distance Calculator – 2D & 3D Coordinate Distance',
    name: 'Distance Calculator',
    description: 'Calculate Euclidean straight-line distance and midpoint coordinates between two points in 2D (x, y) or 3D (x, y, z) space.',
    formulaName: 'Euclidean Distance Formula',
    formulaExpr: 'd = √[(x₂ − x₁)² + (y₂ − y₁)²] (or + (z₂ − z₁)² in 3D)',
    formulaExplanation: 'Derived from the Pythagorean theorem, squaring coordinate differences ensures every squared component is non-negative regardless of quadrant.',
    workedExample: 'From (1, 2) to (4, 6): Δx = 3, Δy = 4, so d = √(3² + 4²) = √25 = 5 units, with midpoint ((1+4)/2, (2+6)/2) = (2.5, 4).',
    howToSteps: [
      'Choose 2D Plane (x, y) or 3D Space (x, y, z) under Space Dimension.',
      'Enter coordinates for Point 1 (x₁, y₁[, z₁]) and Point 2 (x₂, y₂[, z₂]).',
      'Inspect straight-line Euclidean Distance alongside coordinate deltas (Δx, Δy) and exact Midpoint.'
    ],
    practicalNote: 'Because differences are squared before summing, Euclidean distance stays positive regardless of whether coordinates sit in negative quadrants.',
    related: ['sec-slope-calc', 'sec-pythagorean-calc', 'sec-right-triangle-calc', 'sec-area-calc'],
    faqs: [
      { q: 'Can distance between two distinct coordinates ever be negative?', a: 'No. Distance is a non-negative scalar magnitude; swapping Point 1 and Point 2 produces the exact same distance.' },
      { q: 'How is midpoint related to distance?', a: 'The midpoint averages the x and y coordinates of the endpoints, splitting the total segment distance cleanly into two equal halves.' },
      { q: 'How does 3D Euclidean distance differ from 2D distance?', a: '3D distance simply adds the squared z-coordinate difference inside the square root: √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²).' }
    ]
  },
  'sec-circle-calc': {
    title: 'Circle Calculator – Radius, Diameter, Area & Circumference',
    name: 'Circle Calculator',
    description: 'Solve radius (r), diameter (d), circumference (C), and area (A) simultaneously by entering any single known circle measurement.',
    formulaName: 'Circle Geometric Identities',
    formulaExpr: 'd = 2r | C = 2πr = πd | A = πr²',
    formulaExplanation: 'Every metric of a circle depends solely on a single parameter (radius), allowing exact conversion between perimeter, diameter, and area.',
    workedExample: 'For a circle with radius r = 7 cm: Diameter = 14 cm, Circumference = 14π ≈ 43.98 cm, and Area = 49π ≈ 153.94 cm².',
    howToSteps: [
      'Select which single measurement you already know under Given Known Metric (Radius, Diameter, Circumference, or Area).',
      'Type the known value and optionally set a Central Angle θ (0°–360°) if sizing an arc or pie sector.',
      'Read all four core circle dimensions—Radius, Diameter, Circumference, and Area—computed together instantaneously.'
    ],
    practicalNote: 'Providing just one positive dimension uniquely defines the circle; sector arc length scales linearly with θ / 360°.',
    related: ['sec-area-calc', 'sec-volume-calc', 'sec-surface-area-calc', 'sec-pythagorean-calc'],
    faqs: [
      { q: 'How do you find radius when only the area is known?', a: 'Rearranging A = πr² gives r = √(A / π). For example, an area of 153.94 yields r ≈ 7.' },
      { q: 'What happens to circle area when the radius doubles?', a: 'Because area depends on r², doubling the radius multiplies circumference by 2× but increases area by 4×.' },
      { q: 'What is the relationship between diameter and circumference?', a: 'Circumference is always π times the diameter (C = πd ≈ 3.14159 × d), regardless of the circle’s size.' }
    ]
  },
  'sec-surface-area-calc': {
    title: 'Surface Area Calculator – Sphere, Cylinder, Cube & Cone',
    name: '3D Surface Area Calculator',
    description: 'Calculate total exterior surface area for spheres, cylinders, cones, cubes, and rectangular prisms cleanly with exact geometry formulas.',
    formulaName: 'Total Exterior Surface Area',
    formulaExpr: 'Cube = 6s² | Sphere = 4πr² | Cylinder = 2πr(r + h) | Cone = πr(r + √(r² + h²))',
    formulaExplanation: 'Sums lateral curved or side areas plus top and bottom circular or rectangular bases for wrapping, painting, or heat-transfer sizing.',
    workedExample: 'A cube with side s = 4 has surface area 6 × 4² = 96 square units; a sphere with radius r = 5 has surface area 4π × 25 ≈ 314.16 square units.',
    howToSteps: [
      'Select the 3D Solid shape (Cube, Box, Sphere, Cylinder, or Cone).',
      'Enter radius, height, or edge dimensions in consistent units.',
      'Review both Total Exterior Surface Area (including top/bottom caps) and curved Lateral Surface Area.'
    ],
    practicalNote: 'When calculating paint, primer, or sheet-metal wrap for an open-top tank or pipe, check the Lateral Surface Area metric rather than closed Total Surface Area.',
    related: ['sec-volume-calc', 'sec-area-calc', 'sec-circle-calc', 'sec-pythagorean-calc'],
    faqs: [
      { q: 'What is the difference between lateral surface area and total surface area?', a: 'Lateral surface area excludes the top and bottom bases (e.g., 2πrh for a cylinder), whereas total surface area adds both caps (2πrh + 2πr²).' },
      { q: 'Why does a cone surface area use slant height?', a: 'The curved lateral cone sector spans radius l = √(r² + h²), the straight slant edge from base rim to apex rather than perpendicular height h.' },
      { q: 'What units are used for surface area?', a: 'Surface area is always measured in square units (such as cm², m², in², or ft²), whereas volume uses cubic units.' }
    ]
  },
  'sec-pythagorean-calc': {
    title: 'Pythagorean Theorem Calculator – Right Triangles',
    name: 'Pythagorean Theorem Calculator',
    description: 'Solve for missing hypotenuse c or leg a/b in any right triangle using a² + b² = c² with step-by-step radical output.',
    formulaName: 'Pythagorean Theorem',
    formulaExpr: 'c = √(a² + b²) | a = √(c² − b²)',
    formulaExplanation: 'In any right triangle where angle C = 90°, the square of the longest side (hypotenuse c) equals the sum of squares of legs a and b.',
    workedExample: 'With legs a = 5 and b = 12, hypotenuse c = √(5² + 12²) = √(25 + 144) = √169 = 13.',
    howToSteps: [
      'Pick which triangle side to solve under Solve For (Hypotenuse c, Leg a, or Leg b).',
      'Enter the two known positive side lengths cleanly.',
      'Read the solved side length in decimal and exact square-root radical form alongside acute angle indicators.'
    ],
    practicalNote: 'When solving for a leg (a or b), make sure the hypotenuse c input exceeds the known leg, otherwise no real right triangle exists.',
    related: ['sec-right-triangle-calc', 'sec-distance-calc', 'sec-root-calc', 'sec-slope-calc'],
    faqs: [
      { q: 'Can hypotenuse c ever be shorter than leg a or b?', a: 'No. In a real right triangle, the hypotenuse opposite the 90° angle must always exceed both perpendicular legs (c > a and c > b).' },
      { q: 'What are Pythagorean triples?', a: 'Pythagorean triples are integer side sets like (3, 4, 5), (5, 12, 13), and (8, 15, 17) where a² + b² = c² holds with whole numbers.' },
      { q: 'Does the Pythagorean theorem work on non-right triangles?', a: 'No. a² + b² = c² applies strictly to right triangles with one 90° angle; general triangles require the Law of Cosines.' }
    ]
  },
  'sec-right-triangle-calc': {
    title: 'Right Triangle Calculator – Sides, Angles & Area',
    name: 'Right Triangle Calculator',
    description: 'Find all three side lengths, acute angles α and β, perimeter, and area of a right-angled triangle from two known inputs.',
    formulaName: 'Right-Triangle Trigonometry & Area',
    formulaExpr: 'α = arctan(a/b) | β = 90° − α | Area = ½·a·b',
    formulaExplanation: 'Combines a² + b² = c² with trigonometric sine, cosine, and tangent ratios so knowing any two valid values determines the complete triangle.',
    workedExample: 'Legs a = 3 and b = 4 yield hypotenuse c = 5, acute angles α = arctan(3/4) ≈ 36.87° and β ≈ 53.13°, perimeter 12, and area 6.',
    howToSteps: [
      'Choose a Known Pair from the dropdown (Two Legs, Leg & Hypotenuse, Leg & Angle, or Hypotenuse & Angle).',
      'Type any two independent values ensuring acute angles fall strictly between 0° and 90°.',
      'Inspect all three sides (a, b, c), both acute angles (α, β), Area, Perimeter, and Altitude.'
    ],
    practicalNote: 'Checking that α + β equals 90° confirms geometric consistency alongside perimeter = a + b + c.',
    related: ['sec-pythagorean-calc', 'sec-slope-calc', 'sec-area-calc', 'sec-distance-calc'],
    faqs: [
      { q: 'Why do the two acute angles of a right triangle always sum to 90°?', a: 'All interior angles in a triangle total 180°, so once one angle is 90°, the remaining two angles must add up to 180° − 90° = 90°.' },
      { q: 'Can knowing only two angles solve a right triangle?', a: 'No. Angles alone fix the triangle’s shape (similarity) but not its scale; at least one side length is required.' },
      { q: 'How do you find the area of a right triangle?', a: 'Multiply the two perpendicular legs and divide by 2: Area = (a × b) / 2. The hypotenuse is not needed when both legs are known.' }
    ]
  },
  'sec-gpa-calc': {
    title: 'College & School GPA Calculator – 4.0 Scale',
    name: 'College & School GPA Calculator',
    description: 'Calculate weighted semester or cumulative GPA on a 4.0 scale from course letter grades and credit hours instantly.',
    formulaName: 'Credit-Weighted Grade Point Average',
    formulaExpr: 'GPA = Σ(Credit_i × GradePoint_i) / Σ(Credit_i)',
    formulaExplanation: 'Multiplies each course’s credit weight by its 4.0-scale letter value (A=4.0, A−=3.7, B+=3.3, B=3.0, etc.) and divides by total attempted credits.',
    workedExample: 'A 3-credit A (4.0 × 3 = 12) and a 3-credit B (3.0 × 3 = 9) yield 21 quality points across 6 credits: 21 ÷ 6 = 3.50 GPA.',
    howToSteps: [
      'Enter each course name (optional), earned Letter Grade (A through F), and Credit Hours in the dynamic course list.',
      'Click Add Course to append extra classes—or remove rows cleanly anytime.',
      'Read cumulative Semester GPA on a 4.00 scale along with Total Credits and Total Quality Points.'
    ],
    practicalNote: 'Repeating a failed course or shifting a 4-credit lab up by one letter tier raises total quality points twice as fast as an equivalent gain in a 2-credit seminar.',
    related: ['sec-grade-calc', 'sec-pct-calc', 'sec-stats-calc', 'sec-ratio-calc'],
    faqs: [
      { q: 'What scale is used for letter grades?', a: 'This GPA calculator uses the standard 4.0 college scale: A/A+ = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, D = 1.0, and F = 0.0.' },
      { q: 'How do credit hours impact GPA?', a: 'A 4-credit science course carries twice the weight of a 2-credit elective when computing weighted quality points.' },
      { q: 'Does a withdrawn (W) or pass/fail course change my GPA?', a: 'Most colleges exclude W, Pass, and Credit courses from GPA credit hours, though incomplete or failing grades may reduce your average.' }
    ]
  },
  'sec-stair-calc': {
    title: 'Stair Calculator – Rise, Run, Risers & Stringer Length',
    name: 'Staircase Calculator',
    description: 'Calculate exact stair riser count, actual riser height, total run, tread count, stringer length, and incline angle for building stairs.',
    formulaName: 'Stair Riser & Stringer Geometry',
    formulaExpr: 'Risers = round(Total Rise / Target Riser) | Stringer = √(Total Rise² + Total Run²)',
    formulaExplanation: 'Divides total floor-to-floor rise into even risers (often 7–7.75 in residential codes), with Treads = Risers − 1 (or equal if top tread is included).',
    workedExample: 'A 108 in total rise targeting 7.5 in risers divides into 14 risers of 7.71 in each and 13 treads; at 10 in tread depth, total run is 130 in and stringer length is √(108² + 130²) ≈ 169.0 in.',
    howToSteps: [
      'Measure and enter Total Vertical Rise from finished lower floor to finished upper floor in inches.',
      'Enter your Target Riser Height (typically 7" to 7.75") and Tread Depth (10" to 11").',
      'Inspect total Risers, exact individual Riser Height, Tread Count, Total Horizontal Run, Stringer Length, and Pitch Angle.'
    ],
    practicalNote: 'Verify IRC / local building codes before cutting stringers: most residential codes require riser variation of no more than 3/8 inch across the entire flight.',
    related: ['sec-pythagorean-calc', 'sec-slope-calc', 'sec-gravel-calc', 'sec-area-calc'],
    faqs: [
      { q: 'Why does a standard staircase usually have one fewer tread than risers?', a: 'The top step lands directly onto the upper floor landing itself, so an n-riser stair flight typically needs n − 1 intermediate treads.' },
      { q: 'What is the typical residential comfort guideline (7-11 rule)?', a: 'Common residential stair guidelines target around a 7 to 7.75 in riser height paired with a 10 to 11 in tread run for comfortable stride.' },
      { q: 'What is the minimum headroom clearance recommended for stairs?', a: 'Most residential building codes (such as the IRC) specify at least 6 ft 8 in (80 inches) of vertical headroom measured from the tread nosing line.' }
    ]
  },
  'sec-gravel-calc': {
    title: 'Gravel Calculator – Cubic Yards & Tons Estimator',
    name: 'Gravel Calculator',
    description: 'Estimate cubic feet, cubic yards, and US tons of crushed stone, driveway gravel, or pea gravel from length, width, and compacted depth.',
    formulaName: 'Volume to Weight Conversion',
    formulaExpr: 'Cubic Yards = (Length ft × Width ft × (Depth in / 12)) / 27 | Tons = Cubic Yards × Density',
    formulaExplanation: 'Converts square footage × depth in inches into cubic feet, divides by 27 for cubic yards, and multiplies by compacted stone density (~1.35–1.5 tons/yd³).',
    workedExample: 'A 20 ft × 10 ft driveway spread 3 in deep needs (20 × 10 × 0.25) = 50 cu ft = 1.85 cu yds, or roughly 2.59 US tons at 1.4 tons/yd³.',
    howToSteps: [
      'Enter Driveway / Path Length and Width in feet, plus desired Layer Depth in inches.',
      'Select a Material Density or adjust Tons per Cubic Yard to match washed pea gravel, crushed limestone, or decomposed granite.',
      'Read exact Cubic Yards, Cubic Feet, Surface Area covered, and estimated order weight in US Tons.'
    ],
    practicalNote: 'Ordering an extra 5% to 10% covers compaction settling and uneven sub-base hollows.',
    related: ['sec-volume-calc', 'sec-area-calc', 'sec-density-calc', 'sec-stair-calc'],
    faqs: [
      { q: 'How much does one cubic yard of crushed gravel weigh?', a: 'Most washed stone and crushed aggregate averages 1.35 to 1.50 US tons (2,700–3,000 lbs) per cubic yard depending on moisture and rock type.' },
      { q: 'Should I order extra gravel for compaction?', a: 'Adding a 5%–10% buffer accounts for uneven sub-base grading and settling when compacted with a plate compactor.' },
      { q: 'How thick should a driveway gravel base layer be?', a: 'Standard residential driveways typically use 4 to 6 inches of compacted crushed stone, often layered with larger base rock beneath finer top gravel.' }
    ]
  },
  'sec-density-calc': {
    title: 'Density Calculator – Mass, Volume & ρ = m / V',
    name: 'Density Calculator',
    description: 'Solve for density (ρ), mass (m), or volume (V) using ρ = m / V with common material presets like water, aluminum, steel, and concrete.',
    formulaName: 'Mass-Volume-Density Relation',
    formulaExpr: 'ρ = m / V | m = ρ × V | V = m / ρ',
    formulaExplanation: 'Relates an object’s mass (grams or kg) to the 3D space it occupies (cm³ or m³), allowing any missing parameter to be solved cleanly.',
    workedExample: 'A block weighing m = 250 g with volume V = 125 cm³ has density ρ = 250 ÷ 125 = 2.00 g/cm³ (2,000 kg/m³).',
    howToSteps: [
      'Optional: select a reference substance under Material Presets (Water, Aluminum, Iron, Concrete) to pre-load standard density.',
      'Choose whether to solve Density (ρ = m/V), Mass (m = ρV), or Volume (V = m/ρ) and enter two known quantities.',
      'Compare the output in g/cm³, kg/m³, and lb/ft³ cleanly.'
    ],
    practicalNote: 'Because 1 mL equals exactly 1 cm³, water displacement volume measurements in milliliters map directly into g/cm³ without extra conversion factors.',
    related: ['sec-volume-calc', 'sec-gravel-calc', 'sec-bsa-calc', 'sec-ratio-calc'],
    faqs: [
      { q: 'How do you convert g/cm³ to kg/m³?', a: 'Multiply g/cm³ by 1,000. For example, water has density 1.0 g/cm³ = 1,000 kg/m³.' },
      { q: 'What determines if an object floats in water?', a: 'Objects with overall average density below water’s ~1.0 g/cm³ float, while denser materials sink.' },
      { q: 'What is the density of pure liquid water?', a: 'At 4°C, pure water has a density of approximately 1.00 g/cm³ (1,000 kg/m³ or 8.34 lb/US gal).' }
    ]
  },
  'sec-grade-calc': {
    title: 'Grade Calculator – Weighted Average & Final Exam Target',
    name: 'Grade Calculator',
    description: 'Calculate weighted course averages across exams, homework, and labs, or find the exact final exam score needed for your target grade.',
    formulaName: 'Weighted Average & Required Final Score',
    formulaExpr: 'Grade = Σ(Score_i × Weight_i) / Σ(Weight_i) | Needed Final = (Target − Current×(1−W)) / W',
    formulaExplanation: 'Combines category scores proportionally by syllabus weight, and solves algebraically for the missing final exam percentage.',
    workedExample: 'Sitting at 86% across 80% of the syllabus, hitting 88% overall requires a final exam (20% weight) score of (88 − 0.8×86) ÷ 0.2 = 96%.',
    howToSteps: [
      'Pick Calculation Mode: Weighted Grade Calculator (category rows) or Final Exam Grade Target.',
      'Enter each assignment or exam Score (%) and syllabus Weight (%), or enter Current Class Grade, Desired Final Grade, and Final Exam Weight.',
      'Read your current weighted percentage or the exact Final Exam Score required to reach your letter grade.'
    ],
    practicalNote: 'If your required final exam score exceeds 100%, test a slightly lower target grade or check whether extra credit or dropped quizzes apply.',
    related: ['sec-gpa-calc', 'sec-pct-calc', 'sec-stats-calc', 'sec-ratio-calc'],
    faqs: [
      { q: 'What if weighted categories do not sum to 100% yet?', a: 'Current running grade divides accumulated weighted points by the total completed weight so mid-semester percentages stay accurate.' },
      { q: 'How can a required final score exceed 100%?', a: 'If the target overall grade requires more points than remain in the final exam weight, exceeding 100% shows extra credit would be necessary.' },
      { q: 'How is a weighted average calculated from percentage categories?', a: 'Multiply each category score by its decimal weight (e.g., 20% = 0.20), add all weighted points together, and divide by the sum of weights entered.' }
    ]
  },
  'sec-bra-size-calc': {
    title: 'Bra Size Calculator – Band & Cup Estimator (US / UK / EU)',
    name: 'Bra Size Calculator',
    description: 'Estimate US, UK, and EU bra band and cup sizes from snug/loose underbust and standing/leaning bust tape measurements.',
    formulaName: 'Underbust Band & Bust Difference',
    formulaExpr: 'Cup Index = Average Bust (in) − Band Size (in)',
    formulaExplanation: 'Determines band size from relaxed underbust girth and maps each 1-inch increment above band size to alphabetical cup progression (1"=A, 2"=B, 3"=C, 4"=D, etc.).',
    workedExample: 'A loose underbust measuring 31 in (band 32) and standing bust measuring 35 in yields a 3-inch difference (C cup), estimating a 32C.',
    howToSteps: [
      'Choose Inches or Centimeters under Measurement Unit using a soft flexible measuring tape without compressing tissue.',
      'Enter Snug Underbust, Loose Underbust, Standing Bust, and 90°-Leaning Bust measurements.',
      'Compare estimated US, UK, and EU band-and-cup sizes plus sister size recommendations.'
    ],
    practicalNote: 'Sister sizes (such as 34C and 32D) carry identical cup volume on adjacent band lengths for brand-by-brand fit tuning.',
    related: ['sec-bf-calc', 'sec-bsa-calc', 'sec-ratio-calc', 'sec-pct-calc'],
    faqs: [
      { q: 'Why do standing and leaning bust measurements both matter?', a: 'Averaging standing and 90°-leaning bust measurements accounts for tissue projection so cup volume estimates are less likely to underestimate.' },
      { q: 'How do US and UK cup letters differ past D?', a: 'Both systems share A, B, C, D, and DD; beyond DD, UK sizing progresses E, F, FF, G while US brands vary across DDD/F, G, H.' },
      { q: 'What is a sister size in bra fitting?', a: 'A sister size keeps the same cup volume while adjusting band tightness: go down one band and up one cup for a snugger band, or up one band and down one cup for a looser band.' }
    ]
  },
  'sec-fuel-cost-calc': {
    title: 'Fuel Cost & Trip Gas Expense Calculator',
    name: 'Fuel Cost Calculator',
    description: 'Estimate trip fuel consumption, total gas cost, cost per mile/km, and per-passenger split across MPG or L/100km.',
    formulaName: 'Trip Fuel & Cost Formula',
    formulaExpr: 'Fuel Needed = Distance / Fuel Economy | Total Cost = Fuel Needed × Fuel Price',
    formulaExplanation: 'Converts distance, efficiency (MPG US/UK, km/L, or L/100km), optional round-trip doubling, and passenger count into exact cost per person.',
    workedExample: 'A 300-mile drive averaging 30 MPG at $3.50/gallon uses 10 gallons for a total fuel cost of $35.00 ($17.50 each split 2 ways).',
    howToSteps: [
      'Select distance and economy units (Miles / US MPG, km / L/100km, or km / km/L) and type Trip Distance.',
      'Enter your Vehicle Fuel Efficiency (or pick a Vehicle Class Preset), Fuel Price, and Passengers splitting cost.',
      'Toggle Round-Trip (2×) if modeling both directions, then read Total Fuel Cost, Gallons/Liters needed, and Cost per Passenger.'
    ],
    practicalNote: 'Using real-world highway fuel economy rather than brochure mixed ratings prevents under-budgeting long interstate road trips.',
    related: ['sec-mileage-calc', 'sec-distance-calc', 'sec-pct-calc', 'sec-ratio-calc'],
    faqs: [
      { q: 'How do you convert L/100km to US MPG?', a: 'Divide 235.215 by the L/100km figure (for example, 7.8 L/100km ≈ 30.15 US MPG).' },
      { q: 'How does highway speed change trip fuel cost?', a: 'Aerodynamic drag rises with speed squared, so driving significantly above 65–70 mph lowers real-world MPG and raises fuel expense.' },
      { q: 'Should I double the one-way distance for a round trip?', a: 'Yes. Enter the total round-trip distance (or double your one-way mileage) to include both outbound and return fuel expenses.' }
    ]
  },
  'sec-mileage-calc': {
    title: 'Mileage Reimbursement & Tax Deduction Calculator',
    name: 'Mileage Reimbursement Calculator',
    description: 'Compute business mileage reimbursement totals, toll expenses, and estimated tax savings at IRS standard or custom per-mile rates.',
    formulaName: 'Mileage Reimbursement Total',
    formulaExpr: 'Reimbursement = (Distance × Per-Mile Rate) + Tolls & Parking',
    formulaExplanation: 'Multiplies qualified business miles or kilometers by your employer or standard mileage rate, adds direct travel fees, and estimates tax-shield value by marginal bracket.',
    workedExample: '1,200 business miles at $0.70/mile plus $25.00 in tolls equals $840.00 + $25.00 = $865.00 total reimbursement.',
    howToSteps: [
      'Pick a standard rate preset (Business, Medical/Moving, Charity, or Custom Per-Mile Rate) cleanly.',
      'Enter total Distance Driven plus any direct Tolls & Parking Expenses ($).',
      'Optionally select your Marginal Income Tax Bracket to compare gross mileage payout and estimated tax deduction impact.'
    ],
    practicalNote: 'Keep dated trip logs showing start location, destination, odometer miles, and business purpose to substantiate expense reimbursements.',
    related: ['sec-fuel-cost-calc', 'sec-salary-calc', 'sec-distance-calc', 'sec-roi-calc'],
    faqs: [
      { q: 'Do standard mileage rates already cover fuel and maintenance?', a: 'Yes. Standard business mileage rates bundle fuel, depreciation, insurance, and routine maintenance into one per-mile rate, while parking and tolls add separately.' },
      { q: 'What mileage log details are usually required for reimbursement?', a: 'Employers and tax agencies normally require dates, starting/ending destinations, business purpose, and total distance per trip.' },
      { q: 'Can you claim both standard mileage and actual fuel costs?', a: 'No. Tax rules require choosing either the standard per-mile rate (plus qualifying tolls/parking) or itemized actual vehicle expenses for the same trip.' }
    ]
  },
  'box-std-mode': {
    title: 'Standard Calculator – Arithmetic, Memory & History',
    name: 'Standard Calculator',
    description: 'Clean 4-function arithmetic calculator with percentage key, sign toggle, memory registers (MC, MR, M+, M−, MS), keyboard input, and calculation history.',
    formulaName: 'Arithmetic & Memory Register Operations',
    formulaExpr: 'M+ adds display to memory | M− subtracts | MR recalls stored value | MC clears',
    formulaExplanation: 'Supports physical keyboard entry (+, −, *, /, Enter, Esc, Backspace) alongside running evaluation history stored locally in your browser.',
    workedExample: 'Pressing ( 125 + 75 ) × 15 % evaluates 200 × 0.15 = 30 cleanly and logs the step in your local history drawer.',
    howToSteps: [
      'Click buttons onscreen or type directly on your computer keyboard (numbers, +, -, *, /, Enter, Esc, Backspace).',
      'Use MC, MR, M+, M−, and MS memory buttons to hold intermediate subtotals without writing numbers down.',
      'Open the top Calculation History drawer anytime to inspect or reload past expressions locally.'
    ],
    practicalNote: 'The STD / SCI pill lets you expand full trigonometric and logarithmic keys without leaving your calculation tape.',
    related: ['box-sci-mode', 'sec-pct-calc', 'sec-ratio-calc', 'sec-root-calc'],
    faqs: [
      { q: 'Can I use my computer keyboard with the Standard Calculator?', a: 'Yes. Number keys, operators (+, -, *, /), Enter (=), Backspace, and Escape (AC) work directly.' },
      { q: 'How do Memory keys (M+, MR, MC) work?', a: 'MS stores the current number, M+ adds it to memory, M− subtracts it, MR recalls the total, and MC clears memory back to zero.' },
      { q: 'How do percentages work on the Standard Calculator?', a: 'Entering a number followed by % converts it to a decimal fraction (divided by 100), making quick markups, discounts, and tip checks instant.' }
    ]
  },
  'box-sci-mode': {
    title: 'Scientific Keypad Calculator – Trig, Log & History',
    name: 'Scientific Keypad Calculator',
    description: 'Interactive scientific keypad calculator with trigonometry (sin, cos, tan), DEG/RAD toggle, log, ln, powers, roots, factorials, constants, and memory registers.',
    formulaName: 'Trigonometric & Scientific Functions',
    formulaExpr: 'Angle Conversion: Radians = Degrees × (π / 180) | Factorial: n! = n × (n − 1) × … × 1',
    formulaExplanation: 'Switch seamlessly between Degrees (DEG) and Radians (RAD) for sin, cos, and tan, compute log₁₀, ln, √x, x², xʸ, 1/x, |x|, n!, π, e, and nested parentheses.',
    workedExample: 'In DEG mode, pressing sin(30) yields 0.5; log(1000) yields 3; and 5! yields 120.',
    howToSteps: [
      'Check the DEG / RAD indicator before computing sin, cos, or tan so angle units match your problem.',
      'Enter expressions via touchscreen/mouse keypad or physical keyboard with full nested parentheses support.',
      'Use ANS, x², xʸ, √x, log, ln, n!, and memory registers (MS, M+, M−, MR, MC) for multi-step STEM evaluations.'
    ],
    practicalNote: 'Switching from DEG to RAD converts trigonometric evaluation inputs cleanly for calculus, physics waves, and radian-measured engineering equations.',
    related: ['box-std-mode', 'sec-log-calc', 'sec-root-calc', 'sec-pythagorean-calc'],
    faqs: [
      { q: 'How do I toggle between Degrees and Radians?', a: 'Click the DEG / RAD switcher button in the calculator header bar; the screen status badge immediately updates between SCI • DEG and SCI • RAD.' },
      { q: 'Can I type calculations with my physical keyboard?', a: 'Yes. Digits, arithmetic operators, parentheses, Enter (=), and Backspace all execute directly in real time.' },
      { q: 'How does the Memory (M+, MR, MC) feature work?', a: 'MS saves the current value into memory, M+ and M− accumulate or subtract from it, MR recalls it into your expression, and MC clears memory.' }
    ]
  }
};

export const CATEGORY_HUB_META = {
  financial: {
    slug: 'financial',
    title: 'Financial Calculators Suite | Numzyra',
    h1: 'Financial Calculators Suite',
    description: 'Free client-side financial calculators for Loan & EMI, Bike EMI, In-Hand Salary, HELOC, Inflation, SIP, ROI, and Sale Discounts.',
    intro: 'Run private, client-side financial calculations covering personal & two-wheeler loan EMIs, take-home salary breakdowns, HELOC draw vs. repayment schedules, inflation, SIP wealth projections, and ROI.',
  },
  fitness: {
    slug: 'fitness',
    title: 'Health & Fitness Calculators Suite | Numzyra',
    h1: 'Health & Fitness Calculators Suite',
    description: 'Free health and body composition calculators including U.S. Navy Body Fat, Protein Intake, Body Surface Area, Ovulation, Period, and Pregnancy Weight Gain.',
    intro: 'Private anthropometric, fitness, and cycle forecasting tools processed locally in your browser using U.S. Navy, IOM, and clinical reference equations.',
  },
  math: {
    slug: 'math',
    title: 'Math & Algebra Solvers | Numzyra',
    h1: 'Math Tools & Solvers Suite',
    description: '21 interactive math and geometry solvers for percentages, slope & graphs, factoring, LCM/GCF, statistics, logs, roots, binary, hex, volume, area, and triangles.',
    intro: 'Explore 21 interactive arithmetic, algebra, number theory, statistics, and 2D/3D geometry solvers with step-by-step formulas and worked examples.',
  },
  other: {
    slug: 'other',
    title: 'Daily Utilities & Tools | Numzyra',
    h1: 'Other Everyday Utilities & Tools',
    description: 'Everyday calculators for College GPA, Weighted Final Grades, Fuel Cost, Business Mileage, Bra Sizing, Staircases, Gravel, and Density.',
    intro: 'Practical daily calculators for students, drivers, builders, and everyday planning—executed 100% locally in your browser.',
  }
};
