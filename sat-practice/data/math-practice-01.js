window.SAT_TESTS = window.SAT_TESTS || {};
window.SAT_TESTS["math-practice-01"] = {
  "schemaVersion": "1.0",
  "testId": "math-practice-01",
  "title": "SAT Math Practice #1",
  "section": "Math",
  "durationMinutes": 32,
  "questionCount": 20,
  "questions": [
    {
      "id": "M01-Q001",
      "type": "mcq",
      "domain": "Algebra",
      "skill": "Systems of Linear Equations",
      "difficulty": "Hard",
      "question": "In the system 3x − 4y = 7 and kx + 6y = 5, k is a constant. If the system has no solution, what is the value of k?",
      "explanation": "No solution means the lines are parallel and distinct. Equal slopes give 3/4 = −k/6, so k = −9/2. The y-intercepts then differ, so the lines never meet.",
      "answerEncoded": "QQ==",
      "options": [
        "−9/2",
        "−2",
        "2",
        "9/2"
      ],
      "estimatedTime": 75,
      "tags": [
        "systems",
        "no-solution"
      ]
    },
    {
      "id": "M01-Q002",
      "type": "spr",
      "domain": "Algebra",
      "skill": "Linear Equations in One Variable",
      "difficulty": "Hard",
      "question": "The equation 5(x − 2) + 3k = ax + 14 has infinitely many solutions, where a and k are constants. What is the value of a + k?",
      "explanation": "The left side is 5x + (3k − 10). Both sides must be identical, so a = 5 and 3k − 10 = 14, giving k = 8. Therefore a + k = 13.",
      "answerEncoded": "MTM=",
      "tolerance": 0.0,
      "estimatedTime": 80,
      "tags": [
        "identity",
        "infinite-solutions"
      ]
    },
    {
      "id": "M01-Q003",
      "type": "mcq",
      "domain": "Algebra",
      "skill": "Linear Functions",
      "difficulty": "Hard",
      "question": "The function f is linear. For all x, f(x + 3) − f(x − 1) = 20, and f(2) = 7. What is the value of f(10)?",
      "explanation": "The inputs differ by 4, so the slope is 20/4 = 5. Then f(10) = f(2) + 5(10 − 2) = 7 + 40 = 47.",
      "answerEncoded": "Qw==",
      "options": [
        "27",
        "40",
        "47",
        "57"
      ],
      "estimatedTime": 85,
      "tags": [
        "linear",
        "slope"
      ]
    },
    {
      "id": "M01-Q004",
      "type": "mcq",
      "domain": "Algebra",
      "skill": "Linear Equations in Two Variables",
      "difficulty": "Hard",
      "question": "Line k has equation 2x + 5y = 11. Line m is perpendicular to line k and passes through (4, −1). What is the x-coordinate of the x-intercept of line m?",
      "explanation": "The slope of k is −2/5, so the slope of m is 5/2. Line m is y + 1 = (5/2)(x − 4). Setting y = 0 gives 1 = (5/2)(x − 4), so x = 22/5.",
      "answerEncoded": "RA==",
      "options": [
        "−11",
        "2/5",
        "18/5",
        "22/5"
      ],
      "estimatedTime": 100,
      "tags": [
        "perpendicular",
        "intercept"
      ]
    },
    {
      "id": "M01-Q005",
      "type": "spr",
      "domain": "Algebra",
      "skill": "Systems of Linear Equations",
      "difficulty": "Medium",
      "question": "If 4x + 3y = 29 and 3x + 4y = 27, what is the value of x − y?",
      "explanation": "Subtract the second equation from the first: (4x − 3x) + (3y − 4y) = 29 − 27, so x − y = 2.",
      "answerEncoded": "Mg==",
      "tolerance": 0.0,
      "estimatedTime": 70,
      "tags": [
        "systems",
        "elimination"
      ]
    },
    {
      "id": "M01-Q006",
      "type": "mcq",
      "domain": "Algebra",
      "skill": "Linear Systems in Context",
      "difficulty": "Medium",
      "question": "A chemist mixes a 30% acid solution with a 70% acid solution to make 50 liters of a 46% acid solution. How many liters of the 70% solution are used?",
      "explanation": "Let h be the liters of 70% solution. Then 0.70h + 0.30(50 − h) = 0.46(50), so 15 + 0.40h = 23 and h = 20.",
      "answerEncoded": "Qg==",
      "options": [
        "16",
        "20",
        "30",
        "34"
      ],
      "estimatedTime": 85,
      "tags": [
        "mixture",
        "word-problem"
      ]
    },
    {
      "id": "M01-Q007",
      "type": "mcq",
      "domain": "Algebra",
      "skill": "Absolute Value Equations",
      "difficulty": "Hard",
      "question": "The equation |2x − 7| = k, where k is a positive constant, has two solutions. The product of the solutions is 6. What is the value of k?",
      "explanation": "The solutions are (7 + k)/2 and (7 − k)/2. Their product is (49 − k²)/4 = 6, so k² = 25. Since k is positive, k = 5.",
      "answerEncoded": "Qg==",
      "options": [
        "3",
        "5",
        "7",
        "25"
      ],
      "estimatedTime": 110,
      "tags": [
        "absolute-value",
        "roots"
      ]
    },
    {
      "id": "M01-Q008",
      "type": "spr",
      "domain": "Advanced Math",
      "skill": "Quadratic Equations",
      "difficulty": "Medium",
      "question": "The equation 2x² − 12x + c = 0 has exactly one real solution, where c is a constant. What is the value of c?",
      "explanation": "Exactly one solution means the discriminant is zero: (−12)² − 4(2)(c) = 0, so 144 = 8c and c = 18.",
      "answerEncoded": "MTg=",
      "tolerance": 0.0,
      "estimatedTime": 70,
      "tags": [
        "quadratic",
        "discriminant"
      ]
    },
    {
      "id": "M01-Q009",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Nonlinear Systems",
      "difficulty": "Hard",
      "question": "In the xy-plane, the line y = 2x + b intersects the parabola y = x² − 4x + 11 at exactly one point. What is the value of b?",
      "explanation": "Setting the expressions equal gives x² − 6x + (11 − b) = 0. One solution requires 36 − 4(11 − b) = 0, so b = 2.",
      "answerEncoded": "Qg==",
      "options": [
        "−2",
        "2",
        "3",
        "11"
      ],
      "estimatedTime": 105,
      "tags": [
        "tangent",
        "discriminant"
      ]
    },
    {
      "id": "M01-Q010",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Exponential Functions",
      "difficulty": "Hard",
      "question": "The function f(x) = 1200(0.81)^(x/2) models the value, in dollars, of a device x years after purchase. By what percent does the value decrease each year?",
      "explanation": "Rewrite (0.81)^(x/2) as (√0.81)^x = (0.9)^x. Each year the value is 90% of the previous value, a 10% decrease. The 19% figure is the decrease over two years.",
      "answerEncoded": "Qg==",
      "options": [
        "9.5%",
        "10%",
        "19%",
        "81%"
      ],
      "estimatedTime": 110,
      "tags": [
        "exponential",
        "percent-change"
      ]
    },
    {
      "id": "M01-Q011",
      "type": "spr",
      "domain": "Advanced Math",
      "skill": "Rational Equations",
      "difficulty": "Hard",
      "question": "What is the solution to the equation x/(x − 3) + 2/(x + 1) = 12/((x − 3)(x + 1))?",
      "explanation": "Multiply by (x − 3)(x + 1): x(x + 1) + 2(x − 3) = 12, so x² + 3x − 18 = 0 and (x + 6)(x − 3) = 0. Since x = 3 makes a denominator zero, the only solution is −6.",
      "answerEncoded": "LTY=",
      "tolerance": 0.0,
      "estimatedTime": 120,
      "tags": [
        "rational",
        "extraneous"
      ]
    },
    {
      "id": "M01-Q012",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Polynomial Functions",
      "difficulty": "Hard",
      "question": "The polynomial p(x) = x³ + ax² − 5x + 6 has x − 2 as a factor, where a is a constant. What is the value of a?",
      "explanation": "By the factor theorem, p(2) = 0. So 8 + 4a − 10 + 6 = 0, which gives a = −1.",
      "answerEncoded": "Qg==",
      "options": [
        "−3",
        "−1",
        "1",
        "3"
      ],
      "estimatedTime": 90,
      "tags": [
        "polynomial",
        "factor-theorem"
      ]
    },
    {
      "id": "M01-Q013",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Function Transformations",
      "difficulty": "Medium",
      "question": "The function f is defined by f(x) = 3(x − 1)² − 5. If g(x) = f(x + 4) + 2, what is the vertex of the graph of y = g(x) in the xy-plane?",
      "explanation": "The vertex of f is (1, −5). Replacing x with x + 4 shifts the graph 4 units left, and adding 2 shifts it up 2 units. The vertex is (−3, −3).",
      "answerEncoded": "QQ==",
      "options": [
        "(−3, −3)",
        "(−3, −7)",
        "(5, −3)",
        "(5, −7)"
      ],
      "estimatedTime": 80,
      "tags": [
        "vertex",
        "translation"
      ]
    },
    {
      "id": "M01-Q014",
      "type": "spr",
      "domain": "Advanced Math",
      "skill": "Rational Exponents",
      "difficulty": "Hard",
      "question": "For a > 1, the expression (∛(a⁵))(√a) is equivalent to a^n. What is the value of n?",
      "explanation": "∛(a⁵) = a^(5/3) and √a = a^(1/2). Add the exponents: 5/3 + 1/2 = 13/6.",
      "answerEncoded": "Mi4xNjY2NjY2Nw==",
      "tolerance": 0.0007,
      "estimatedTime": 90,
      "tags": [
        "exponents",
        "radicals"
      ]
    },
    {
      "id": "M01-Q015",
      "type": "mcq",
      "domain": "Problem-Solving and Data Analysis",
      "skill": "Percentages",
      "difficulty": "Hard",
      "question": "The price of an item is increased by 25% and then decreased by p%. The final price is 10% less than the original price. What is the value of p?",
      "explanation": "With original price P: 1.25P(1 − p/100) = 0.90P. So 1 − p/100 = 0.72 and p = 28.",
      "answerEncoded": "Qw==",
      "options": [
        "15",
        "18",
        "28",
        "35"
      ],
      "estimatedTime": 95,
      "tags": [
        "percent",
        "successive-change"
      ]
    },
    {
      "id": "M01-Q016",
      "type": "mcq",
      "domain": "Problem-Solving and Data Analysis",
      "skill": "One-Variable Data",
      "difficulty": "Medium",
      "question": "The mean of 15 numbers is 24. When one number is removed, the mean of the remaining 14 numbers is 23. What number was removed?",
      "explanation": "The original sum is 15 × 24 = 360 and the new sum is 14 × 23 = 322. The removed number is 360 − 322 = 38.",
      "answerEncoded": "Qw==",
      "options": [
        "1",
        "25",
        "38",
        "39"
      ],
      "estimatedTime": 85,
      "tags": [
        "mean"
      ]
    },
    {
      "id": "M01-Q017",
      "type": "mcq",
      "domain": "Problem-Solving and Data Analysis",
      "skill": "Conditional Probability",
      "difficulty": "Medium",
      "question": "A group has 120 juniors and 80 seniors. Of these, 45 juniors and 35 seniors take statistics. If a student who takes statistics is chosen at random, what is the probability that the student is a senior?",
      "explanation": "The condition limits the sample to the 45 + 35 = 80 students who take statistics. Of these, 35 are seniors, so the probability is 35/80 = 7/16.",
      "answerEncoded": "Qw==",
      "options": [
        "7/40",
        "2/5",
        "7/16",
        "9/16"
      ],
      "estimatedTime": 95,
      "tags": [
        "probability",
        "conditional"
      ]
    },
    {
      "id": "M01-Q018",
      "type": "mcq",
      "domain": "Geometry and Trigonometry",
      "skill": "Circle Equations",
      "difficulty": "Hard",
      "question": "A circle in the xy-plane has equation x² + y² − 8x + 6y = 11. What is the radius of the circle?",
      "explanation": "Complete the square: (x − 4)² + (y + 3)² = 11 + 16 + 9 = 36. The radius is √36 = 6.",
      "answerEncoded": "Qg==",
      "options": [
        "5",
        "6",
        "11",
        "36"
      ],
      "estimatedTime": 95,
      "tags": [
        "circle",
        "completing-the-square"
      ]
    },
    {
      "id": "M01-Q019",
      "type": "spr",
      "domain": "Geometry and Trigonometry",
      "skill": "Right Triangle Trigonometry",
      "difficulty": "Hard",
      "question": "In right triangle ABC, angle C is the right angle, sin A = 5/13, and AB = 39. What is the area of triangle ABC?",
      "explanation": "BC = 39(5/13) = 15. By the Pythagorean theorem, AC = √(39² − 15²) = 36. The area is (1/2)(15)(36) = 270.",
      "answerEncoded": "Mjcw",
      "tolerance": 0.0,
      "estimatedTime": 90,
      "tags": [
        "trigonometry",
        "area"
      ]
    },
    {
      "id": "M01-Q020",
      "type": "mcq",
      "domain": "Geometry and Trigonometry",
      "skill": "Similar Solids",
      "difficulty": "Hard",
      "question": "Two right circular cones are similar. The ratio of the surface area of the smaller cone to that of the larger cone is 9 to 25. If the volume of the smaller cone is 54 cubic centimeters, what is the volume, in cubic centimeters, of the larger cone?",
      "explanation": "An area ratio of 9 to 25 means a length ratio of 3 to 5, so the volume ratio is 27 to 125. The larger volume is 54(125/27) = 250.",
      "answerEncoded": "Qw==",
      "options": [
        "90",
        "150",
        "250",
        "450"
      ],
      "estimatedTime": 100,
      "tags": [
        "similarity",
        "volume"
      ]
    }
  ],
  "description": "Advanced SAT Math practice",
  "targetScore": "740-790",
  "difficulty": "Hard",
  "version": "1.0.0",
  "calculator": "Allowed",
  "shuffleQuestions": false,
  "shuffleOptions": false
};
