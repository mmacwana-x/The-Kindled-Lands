// The master equation sheet, by region. Each row: name, equation, symbols, principle, direction and traps.
export const GUIDE = {
 "peer": [
  [
   "Measurement and data",
   [
    [
     "★ Percent error",
     "|measured − accepted| ÷ accepted × 100",
     "",
     "How far a result is from the true value, as a share of the true value.",
     "Divide by the accepted value, not yours. This measures accuracy. Precision is how closely repeated trials agree."
    ],
    [
     "Mean",
     "sum of values ÷ number of values",
     "",
     "The balance point of a data set.",
     "One outlier can pull the mean. The median resists it."
    ],
    [
     "Temperature scales",
     "K = °C + 273<br/>°F = (9/5)°C + 32",
     "",
     "Kelvin starts at absolute zero, so it tracks average particle kinetic energy directly.",
     "A change of 1 °C equals a change of 1 K. Ratios only work in Kelvin."
    ]
   ]
  ]
 ],
 "mole": [
  [
   "Matter, heat and gases",
   [
    [
     "★ Density",
     "D = m/V",
     "m mass (g), V volume (cm³ or mL)",
     "How much mass is packed into each unit of volume. It identifies a substance and does not depend on sample size.",
     "m ↑ → D ↑, V ↑ → D ↓. Cutting a sample in half does not change D. Less dense floats on more dense."
    ],
    [
     "★ Ideal gas law",
     "PV = nRT",
     "P pressure (atm), V volume (L), n moles, R constant, T temperature (K)",
     "Gas pressure comes from particles hitting the walls. More particles, faster particles or less space all mean more or harder hits.",
     "V ↓ → P ↑, T ↑ → P ↑, n ↑ → P ↑. Always use Kelvin, and divide temperatures, never subtract."
    ],
    [
     "★ Combined gas law",
     "P<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>/T<sub>2</sub>",
     "Sealed sample (n fixed)",
     "For a sealed gas, PV/T never changes. Cross out whatever is constant to get the simple laws.",
     "Boyle (T fixed): P and V opposite.<br/>Charles (P fixed): V and T together.<br/>Gay-Lussac (V fixed): P and T together."
    ],
    [
     "★ Specific heat",
     "q = mcΔT",
     "q heat (J), m mass (g), c specific heat (J/g·°C), ΔT final − initial",
     "Heat needed to change temperature depends on how much there is, what it is, and how big the change is.",
     "High c → small ΔT for the same heat. Water has a high c, so oceans moderate climate."
    ],
    [
     "Phase change heat",
     "q = mL",
     "L heat of fusion or vaporization (J/g)",
     "During melting or boiling, energy separates particles instead of speeding them up.",
     "Temperature stays flat, so there is no ΔT. Vaporization takes much more than fusion for water."
    ]
   ]
  ],
  [
   "Chemistry",
   [
    [
     "★ Moles",
     "n = mass ÷ molar mass<br/>particles = n × 6.02 × 10<super>23</super>",
     "molar mass (g/mol)",
     "A mole is a counting unit, like a dozen. It links grams you can weigh to particles you cannot count.",
     "Go grams → moles → mole ratio → grams. Balanced-equation coefficients compare moles, never grams."
    ],
    [
     "Percent composition",
     "% = (mass of element ÷ molar mass) × 100",
     "",
     "What share of a compound's mass comes from one element.",
     "Multiply by the subscript first: H in H<sub>2</sub>O counts as 2 × 1 g."
    ],
    [
     "★ Molarity",
     "M = n/V",
     "n moles of solute, V liters of <b>solution</b>",
     "Concentration: how many moles are dissolved in each liter.",
     "Add water → V ↑ → M ↓. Convert mL to L."
    ],
    [
     "★ Dilution",
     "M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>",
     "",
     "Adding water spreads out the solute but does not change how many moles there are.",
     "V<sub>2</sub> is the total final volume, not the water added. Safety: add acid to water."
    ],
    [
     "★ pH",
     "pH = −log[H<super>+</super>]<br/>pH + pOH = 14",
     "[H<super>+</super>] in mol/L; the sum is 14 at 25 °C",
     "A compressed scale for acidity. Each step is a factor of 10.",
     "[H<super>+</super>] ↑ → pH ↓. pH 3 is 100 times more acidic than pH 5. If [H<super>+</super>] = 10<super>−4</super>, pH = 4."
    ],
    [
     "Freezing and boiling point change",
     "ΔT = i·K·m",
     "i particles per formula unit, K solvent constant, m molality (mol/kg solvent)",
     "Dissolved particles get in the way of freezing and boiling. The number of particles matters, not their identity.",
     "Freezing point goes down, boiling point goes up. NaCl (i = 2) does more than sugar (i = 1)."
    ],
    [
     "Reaction energy",
     "ΔH ≈ bonds broken − bonds formed",
     "bond energies (kJ/mol)",
     "Breaking bonds takes in energy. Forming bonds releases it. The difference is the reaction's heat.",
     "ΔH negative = exothermic (releases). ΔH positive = endothermic (absorbs)."
    ],
    [
     "Free energy (extra)",
     "ΔG = ΔH − TΔS",
     "ΔS entropy change, T in K",
     "Reactions are favored when they release heat or spread out energy and matter.",
     "ΔG negative = spontaneous, which does not mean fast. Gas forming usually means ΔS is positive."
    ],
    [
     "★ Half-life",
     "N = N<sub>0</sub>(½)<super>t/T</super>",
     "N<sub>0</sub> starting amount, t time passed, T half-life",
     "Each half-life, half of what is <b>left</b> decays. The rate does not depend on temperature or pressure.",
     "1, 2, 3 half-lives leave ½, ¼, ⅛. It does not reach zero after two."
    ]
   ]
  ]
 ],
 "joule": [
  [
   "Motion and forces",
   [
    [
     "★ Speed and velocity",
     "v = d/t",
     "d distance or displacement (m), t time (s)",
     "How fast position changes. Velocity includes direction; speed does not.",
     "A full lap has zero displacement, so its average velocity is zero."
    ],
    [
     "★ Acceleration",
     "a = Δv/t",
     "a (m/s²)",
     "How fast velocity changes, in size <b>or direction</b>.",
     "Turning at a steady speed is still accelerating."
    ],
    [
     "Constant acceleration",
     "v = v<sub>0</sub> + at<br/>d = v<sub>0</sub>t + ½at²",
     "v<sub>0</sub> starting velocity",
     "With steady acceleration, velocity grows evenly and distance grows with time squared.",
     "From rest, 2 × time → 4 × distance. Projectiles: horizontal speed is constant; only vertical accelerates."
    ],
    [
     "★ Newton's second law",
     "F = ma",
     "F <b>net</b> force (N), m mass (kg)",
     "Net force causes acceleration. Mass resists it.",
     "F ↑ → a ↑, m ↑ → a ↓. Constant velocity means net force is zero."
    ],
    [
     "★ Weight",
     "W = mg",
     "g = 9.8 m/s² on Earth (use 10 to estimate)",
     "Weight is gravity's pull on a mass.",
     "Mass is the same on the Moon. Weight is not. Without air, all objects fall at the same g."
    ],
    [
     "Friction",
     "f = μN",
     "μ coefficient of friction, N normal force",
     "Friction depends on how rough the contact is and how hard the surfaces press together.",
     "Heavier → more friction. Contact area does not appear in the equation."
    ],
    [
     "Gravitation",
     "F = Gm<sub>1</sub>m<sub>2</sub>/r²",
     "r distance between centers",
     "Every mass attracts every other mass, and the pull weakens fast with distance.",
     "r × 2 → F × ¼. r × 3 → F × 1/9. One mass × 2 → F × 2."
    ],
    [
     "★ Momentum",
     "p = mv<br/>FΔt = Δp",
     "p (kg·m/s), FΔt impulse",
     "Mass in motion. With no outside force, the total momentum of a system stays the same.",
     "Longer stopping time → less force (airbags). Keep direction signs."
    ],
    [
     "Centripetal acceleration",
     "a = v²/r",
     "r radius of the circle",
     "Circular motion needs a constant inward pull to keep changing direction.",
     "v × 2 → a × 4. It points to the center. Let go and the object moves in a straight line."
    ],
    [
     "Torque",
     "τ = rF",
     "r distance from pivot, F force at a right angle",
     "Turning effect: a push farther from the pivot turns more.",
     "Balanced seesaw: r<sub>1</sub>F<sub>1</sub> = r<sub>2</sub>F<sub>2</sub>. The lighter person sits farther out."
    ],
    [
     "Hooke's law",
     "F = kx",
     "k stiffness (N/m), x stretch from rest (m)",
     "A spring pulls back in proportion to how far it is stretched.",
     "x is the change in length, not total length. Only true within the elastic limit."
    ],
    [
     "Oscillation period",
     "pendulum T = 2π√(L/g)<br/>spring T = 2π√(m/k)",
     "T period (s), L length",
     "Swing time is set by length and gravity. Bounce time is set by mass and stiffness.",
     "Pendulum mass does not matter. L × 4 → T × 2."
    ],
    [
     "Pressure",
     "P = F/A<br/>P = ρgh (fluid depth)",
     "A area (m²), ρ fluid density, h depth",
     "Force spread over an area. Fluids press harder the deeper you go.",
     "A ↓ → P ↑ (sharp knife). Container shape does not matter, only depth."
    ],
    [
     "Buoyancy",
     "F = ρVg",
     "ρ density of the <b>fluid</b>, V volume displaced",
     "A fluid pushes up with a force equal to the weight of the fluid pushed aside.",
     "Floats if less dense than the fluid. Use fluid density, not the object's."
    ]
   ]
  ],
  [
   "Work and energy",
   [
    [
     "★ Work",
     "W = Fd",
     "F force along the motion, W (J)",
     "Work is energy transferred by a force that moves something.",
     "No movement, or force at a right angle to it, means zero work."
    ],
    [
     "★ Kinetic energy",
     "KE = ½mv²",
     "",
     "Energy of motion.",
     "v × 2 → KE × 4. m × 2 → KE × 2."
    ],
    [
     "★ Gravitational potential energy",
     "PE = mgh",
     "h height (m)",
     "Energy stored by position in a gravitational field.",
     "Without friction, PE lost = KE gained. The path does not matter, only the height."
    ],
    [
     "Power",
     "P = W/t",
     "P (watts, J/s)",
     "How fast work is done.",
     "Same work in half the time → power × 2. This P is not pressure."
    ],
    [
     "Machines",
     "MA = F<sub>out</sub>/F<sub>in</sub><br/>efficiency = W<sub>out</sub>/W<sub>in</sub> × 100",
     "MA mechanical advantage",
     "A machine trades distance for force. It never creates energy.",
     "Less force → more distance. Real efficiency is below 100% because of friction."
    ]
   ]
  ],
  [
   "Electricity",
   [
    [
     "★ Ohm's law",
     "V = IR  or  I = V/R",
     "V voltage (V), I current (A), R resistance (Ω)",
     "Voltage pushes current. Resistance limits it.",
     "R ↑ → I ↓ (V fixed). V ↑ → I ↑ (R fixed). Voltage and current are directly proportional."
    ],
    [
     "★ Electric power",
     "P = IV = I²R = V²/R",
     "P (W)",
     "How fast a circuit transfers energy.",
     "Same outlet (V fixed): lower R → more power. Pick the form that uses what stays constant."
    ],
    [
     "★ Series circuit",
     "R = R<sub>1</sub> + R<sub>2</sub> + …",
     "",
     "One path: the same current flows through everything, and voltage is shared.",
     "Add a resistor → R ↑ → I ↓. One bulb out, all out."
    ],
    [
     "★ Parallel circuit",
     "1/R = 1/R<sub>1</sub> + 1/R<sub>2</sub> + …",
     "",
     "Several paths: each branch gets the full voltage, and current is shared.",
     "Add a branch → total R ↓ → total I ↑. Flip your answer at the end. Homes are wired this way."
    ],
    [
     "Coulomb's law",
     "F = kq<sub>1</sub>q<sub>2</sub>/r²",
     "q charge (C), r distance",
     "Charges push or pull on each other, and the force weakens fast with distance.",
     "r × 2 → F × ¼. Like repel, opposites attract. Same shape as gravity, which only attracts."
    ],
    [
     "Capacitance",
     "C = Q/V",
     "Q charge stored (C), C (farads)",
     "How much charge a device stores for each volt.",
     "Bigger plates or a smaller gap → C ↑."
    ]
   ]
  ],
  [
   "Waves and optics",
   [
    [
     "★ Wave speed",
     "v = fλ",
     "f frequency (Hz), λ wavelength (m)",
     "Each cycle moves the wave forward one wavelength. The medium sets the speed.",
     "In one medium, f ↑ → λ ↓. Entering a new medium, v and λ change but f stays the same."
    ],
    [
     "Period",
     "T = 1/f",
     "T (s)",
     "Time for one full cycle.",
     "f ↑ → T ↓."
    ],
    [
     "Wave energy",
     "E ∝ amplitude²",
     "",
     "Bigger waves carry more energy.",
     "Sound: amplitude = loudness, frequency = pitch. Amplitude × 2 → energy × 4."
    ],
    [
     "Doppler effect",
     "toward: f ↑ λ ↓<br/>away: f ↓ λ ↑",
     "",
     "Motion squeezes waves in front of a source and stretches them behind it.",
     "The heard frequency changes, not the one the source makes. Light moving away is redshifted."
    ],
    [
     "Mirrors and lenses",
     "1/f = 1/d<sub>o</sub> + 1/d<sub>i</sub><br/>M = −d<sub>i</sub>/d<sub>o</sub>",
     "f focal length, d<sub>o</sub> object distance, d<sub>i</sub> image distance",
     "Curved mirrors and lenses redirect light to form an image. Focal length and object distance decide where.",
     "d<sub>i</sub> positive = real image, negative = virtual. Diverging lenses and convex mirrors always make small, upright, virtual images of real objects."
    ],
    [
     "Snell's law (extra)",
     "n<sub>1</sub> sin θ<sub>1</sub> = n<sub>2</sub> sin θ<sub>2</sub>",
     "n index of refraction, θ measured from the normal",
     "Light bends when its speed changes between materials.",
     "Slower medium (higher n) → bends toward the normal."
    ],
    [
     "Photon energy (extra)",
     "E = hf",
     "h Planck's constant",
     "Light energy comes in packets, and higher frequency means a bigger packet.",
     "f ↑ → E ↑, λ ↑ → E ↓. Gamma is highest, radio is lowest."
    ]
   ]
  ]
 ],
 "gene": [
  [
   "Life science",
   [
    [
     "★ Respiration",
     "C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O + ATP",
     "",
     "Cells break down glucose with oxygen to release usable energy.",
     "Photosynthesis is the overall reverse, powered by light. Plants do both."
    ],
    [
     "★ Probability in genetics",
     "P(A and B) = P(A) × P(B)",
     "Independent events",
     "Each child is a fresh, independent draw of alleles.",
     "Aa × Aa → 3:1. AaBb × AaBb → 9:3:3:1 (unlinked genes). Earlier children do not change the odds."
    ],
    [
     "★ 10% rule",
     "next level ≈ 0.10 × this level",
     "",
     "Most energy at each feeding level is used or lost as heat, so little passes on.",
     "10,000 → 1,000 → 100 → 10 kcal. Energy flows one way; matter cycles."
    ],
    [
     "Population change",
     "ΔN = (births + immigration) − (deaths + emigration)",
     "",
     "A population grows when more individuals are added than lost.",
     "Immigration = in. Emigration = exit."
    ],
    [
     "Population growth",
     "exponential: rN<br/>logistic: rN(1 − N/K)",
     "r growth rate, N population, K carrying capacity",
     "Unlimited resources give a J curve. Limited resources give an S curve that levels off at K.",
     "At N = K, growth is zero. Growth is fastest at K/2."
    ],
    [
     "Hardy-Weinberg (extra)",
     "p + q = 1<br/>p² + 2pq + q² = 1",
     "p, q allele frequencies; q² recessive individuals",
     "If nothing drives evolution, allele frequencies stay the same.",
     "Start with q² (recessives), take the root for q, then p = 1 − q. Carriers are 2pq."
    ]
   ]
  ]
 ],
 "star": [
  [
   "Earth and space science",
   [
    [
     "★ Radiometric age",
     "age = half-lives passed × half-life",
     "",
     "Radioactive parents turn into daughters at a steady, known rate, which makes a rock a clock.",
     "25% parent left = 2 half-lives. Carbon-14 is for once-living things up to about 50,000 years, not old rocks."
    ],
    [
     "Kepler's third law",
     "T² = a³",
     "T in years, a in AU (orbits around the Sun)",
     "Planets farther from the Sun take longer to orbit.",
     "a = 4 AU → T = 8 years. Second law: planets move fastest when closest to the Sun."
    ],
    [
     "Star brightness",
     "brightness ∝ L/d²",
     "L luminosity, d distance",
     "How bright a star looks depends on its real output and how far away it is.",
     "d × 2 → looks ¼ as bright. Lower magnitude = brighter."
    ],
    [
     "Star luminosity (extra)",
     "L ∝ R²T<super>4</super>",
     "R radius, T surface temperature (K)",
     "Bigger and hotter stars give off more light.",
     "Cool but bright means huge (red giant). Hot but dim means tiny (white dwarf). Blue is hotter than red."
    ],
    [
     "Redshift",
     "z = Δλ/λ",
     "Δλ shift, λ original wavelength",
     "Expanding space stretches light from distant galaxies, which is evidence for the Big Bang.",
     "Farther galaxy → larger redshift → receding faster."
    ],
    [
     "Relative humidity",
     "RH = vapor present ÷ vapor at saturation × 100",
     "",
     "How close air is to holding all the water vapor it can at that temperature.",
     "Warm the air → RH ↓, even with the same water. At 100% (the dew point), water condenses."
    ],
    [
     "Earthquake magnitude",
     "+1 magnitude = 10 × amplitude, about 32 × energy",
     "",
     "The scale is logarithmic, like pH.",
     "Magnitude 7 vs. 5: 100 × the shaking amplitude, about 1,000 × the energy."
    ]
   ]
  ]
 ]
};
