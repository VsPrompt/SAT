window.SAT_TESTS = window.SAT_TESTS || {};
window.SAT_TESTS["math-practice-08"] = {
  "schemaVersion": "1.0",
  "testId": "math-practice-08",
  "title": "SAT Math Practice #8",
  "section": "Math",
  "durationMinutes": 32,
  "questionCount": 20,
  "questions": [
    {
      "id": "M08-Q001",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Quadratic Equations",
      "difficulty": "Hard",
      "question": "The equation $x^2-(k+3)x+2k=0$ has two distinct positive integer solutions. Which of the following could be the value of $k$?",
      "explanation": "Let the roots be positive integers $r,s$. By Vieta's formulas, $r+s=k+3$ and $rs=2k$. Substituting $k=rs/2$ gives $2(r+s)=rs+6$, so $rs-2r-2s= -6$ and $(r-2)(s-2)=-2$. The positive integer root pair $(r,s)=(3,6)$ satisfies this condition. Thus $k=rs/2=9$, and the roots are distinct and positive.",
      "answerEncoded": "Qw==",
      "title": "Quadratic roots and parameter",
      "options": [
        "5",
        "8",
        "9",
        "12"
      ],
      "estimatedTime": 95,
      "tags": [
        "quadratic",
        "roots",
        "discriminant"
      ]
    },
    {
      "id": "M08-Q002",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Exponential Functions",
      "difficulty": "Hard",
      "question": "If $3^{2x-1}=27^{x-2}\\cdot 9^3$, what is the value of $x$?",
      "explanation": "Rewrite every term with base 3. Since $27^{x-2}=3^{3x-6}$ and $9^3=3^6$, the right side is $3^{3x}$. Thus $2x-1=3x$, so $x=-1$.",
      "answerEncoded": "Qg==",
      "title": "Exponential equation",
      "options": [
        "2",
        "-1",
        "3",
        "4"
      ],
      "estimatedTime": 90,
      "tags": [
        "exponential",
        "equations"
      ]
    },
    {
      "id": "M08-Q003",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Polynomial Remainder Theorem",
      "difficulty": "Hard",
      "question": "A polynomial $P(x)$ leaves a remainder of 7 when divided by $x-2$ and a remainder of $-5$ when divided by $x+1$. If $P(x)$ is divided by $(x-2)(x+1)$, the remainder is $ax+b$. What is the value of $a+b$?",
      "explanation": "The remainder has degree less than 2, so it is $R(x)=ax+b$. The remainder theorem gives $R(2)=2a+b=7$ and $R(-1)=-a+b=-5$. Subtracting the second equation from the first gives $3a=12$, so $a=4$ and $b=-1$. Therefore $a+b=3.",
      "answerEncoded": "Qw==",
      "title": "Polynomial remainder",
      "options": [
        "-4",
        "2",
        "3",
        "12"
      ],
      "estimatedTime": 100,
      "tags": [
        "polynomial",
        "remainder",
        "theorem"
      ]
    },
    {
      "id": "M08-Q004",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Rational Expressions",
      "difficulty": "Hard",
      "question": "For $x\\ne 3$ and $x\\ne -2$, which expression is equivalent to $\\frac{x^2-9}{x^2-x-6}$?",
      "explanation": "Factor the numerator and denominator: $x^2-9=(x-3)(x+3)$ and $x^2-x-6=(x-3)(x+2)$. Cancel the common factor $x-3$ (permitted because $x\\ne3$), leaving $(x+3)/(x+2)$.",
      "answerEncoded": "Qg==",
      "title": "Rational expression equivalence",
      "options": [
        "$\\frac{x-3}{x+2}$",
        "$\\frac{x+3}{x+2}$",
        "$\\frac{x+3}{x-2}$",
        "$\\frac{x-3}{x-2}$"
      ],
      "estimatedTime": 90,
      "tags": [
        "rational-expression",
        "domain"
      ]
    },
    {
      "id": "M08-Q005",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Function Transformations",
      "difficulty": "Hard",
      "question": "The function $g$ is defined by $g(x)= -2f(x-4)+7$. The graph of $f$ has a minimum value of $-3$ at $x=1$. What is the maximum value of $g$, and at what $x$-value does it occur?",
      "explanation": "The input shift $f(x-4)$ moves the extremum 4 units right, from $x=1$ to $x=5$. Multiplication by $-2$ reflects the graph vertically and changes the minimum value $-3$ to a maximum value of $6$. Adding 7 makes that maximum 13.",
      "answerEncoded": "Qg==",
      "title": "Function transformation",
      "options": [
        "Maximum $13$ at $x=1$",
        "Maximum $13$ at $x=5$",
        "Maximum $1$ at $x=5$",
        "Maximum $-1$ at $x=5$"
      ],
      "estimatedTime": 90,
      "tags": [
        "functions",
        "transformations",
        "vertex"
      ]
    },
    {
      "id": "M08-Q006",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Systems of Equations",
      "difficulty": "Hard",
      "question": "The system $y=x^2-5x+4$ and $y=2x-2$ has two solutions. What is the positive difference between the $x$-coordinates of the solutions?",
      "explanation": "Set the expressions for $y$ equal: $x^2-5x+4=2x-2$, so $x^2-7x+6=0$. Factor to get $(x-1)(x-6)=0$. The solutions have $x$-coordinates 1 and 6, whose positive difference is 5.",
      "answerEncoded": "Qw==",
      "title": "Nonlinear system",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "estimatedTime": 105,
      "tags": [
        "systems",
        "nonlinear"
      ]
    },
    {
      "id": "M08-Q007",
      "type": "mcq",
      "domain": "Problem-Solving and Data Analysis",
      "skill": "Percent Change",
      "difficulty": "Hard",
      "question": "A quantity is increased by 20% and then decreased by 20%. The final quantity is 48 less than the original quantity. What was the original quantity?",
      "explanation": "Let the original quantity be $q$. After the two changes it is $1.2q(0.8)=0.96q$. The decrease is therefore $0.04q=48$, giving $q=1,200$.",
      "answerEncoded": "Qg==",
      "title": "Successive percent changes",
      "options": [
        "480",
        "1,200",
        "1,000",
        "1,440"
      ],
      "estimatedTime": 90,
      "tags": [
        "percent-change",
        "reverse-percent"
      ]
    },
    {
      "id": "M08-Q008",
      "type": "mcq",
      "domain": "Problem-Solving and Data Analysis",
      "skill": "Weighted Averages",
      "difficulty": "Hard",
      "question": "A class has 12 students with an average test score of 78 and 18 students with an average score of 86. What is the average score of all 30 students?",
      "explanation": "The combined mean is the weighted average: $(12\\cdot78+18\\cdot86)/30=(936+1548)/30=2484/30=82.8$.",
      "answerEncoded": "Qw==",
      "title": "Weighted average",
      "options": [
        "81.2",
        "82",
        "82.8",
        "83.4"
      ],
      "estimatedTime": 100,
      "tags": [
        "weighted-average",
        "mean"
      ]
    },
    {
      "id": "M08-Q009",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Equivalent Expressions",
      "difficulty": "Hard",
      "question": "For $a>0$, the expression $\\frac{(a^{3/2})^4}{a^{-1}}$ is equivalent to $a^n$. What is the value of $n$?",
      "explanation": "Apply the power-of-a-power rule: $(a^{3/2})^4=a^6$. Dividing by $a^{-1}$ is equivalent to subtracting the exponent, so $6-(-1)=7$. Thus $n=7$.",
      "answerEncoded": "Qw==",
      "title": "Equivalent exponential expression",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "estimatedTime": 100,
      "tags": [
        "exponents",
        "algebraic-equivalence"
      ]
    },
    {
      "id": "M08-Q010",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Quadratic Functions",
      "difficulty": "Hard",
      "question": "A ball's height, in meters, $t$ seconds after it is launched is modeled by $h(t)=-5t^2+30t+2$. What is the maximum height of the ball, in meters?",
      "explanation": "For $h(t)=at^2+bt+c$, the vertex occurs at $t=-b/(2a)=-30/(2(-5))=3$. Then $h(3)=-5(9)+90+2=47$ meters.",
      "answerEncoded": "Qg==",
      "title": "Quadratic maximum",
      "options": [
        "42",
        "47",
        "52",
        "62"
      ],
      "estimatedTime": 100,
      "tags": [
        "quadratic",
        "vertex",
        "maximum"
      ]
    },
    {
      "id": "M08-Q011",
      "type": "mcq",
      "domain": "Geometry and Trigonometry",
      "skill": "Circle Equations",
      "difficulty": "Hard",
      "question": "A circle has center $(3,-2)$ and passes through $(7,1)$. Which equation represents the circle?",
      "explanation": "The radius squared is the squared distance from the center to the point: $(7-3)^2+(1-(-2))^2=4^2+3^2=25$. A circle with center $(h,k)$ has equation $(x-h)^2+(y-k)^2=r^2$, giving $(x-3)^2+(y+2)^2=25$.",
      "answerEncoded": "Qg==",
      "title": "Circle equation",
      "options": [
        "$(x-3)^2+(y+2)^2=16$",
        "$(x-3)^2+(y+2)^2=25$",
        "$(x+3)^2+(y-2)^2=25$",
        "$(x-3)^2+(y+2)^2=49$"
      ],
      "estimatedTime": 100,
      "tags": [
        "circle",
        "coordinate-geometry"
      ]
    },
    {
      "id": "M08-Q012",
      "type": "mcq",
      "domain": "Geometry and Trigonometry",
      "skill": "Similar Triangles",
      "difficulty": "Hard",
      "question": "Two similar triangles have corresponding side lengths in the ratio $3:5$. If the area of the smaller triangle is 54, what is the area of the larger triangle?",
      "explanation": "Areas of similar figures scale by the square of the side-length scale factor. The area ratio is $3^2:5^2=9:25$. The larger area is $54(25/9)=150$.",
      "answerEncoded": "Qw==",
      "title": "Similar triangles",
      "options": [
        "90",
        "120",
        "150",
        "180"
      ],
      "estimatedTime": 100,
      "tags": [
        "similarity",
        "scale-factor"
      ]
    },
    {
      "id": "M08-Q013",
      "type": "mcq",
      "domain": "Problem-Solving and Data Analysis",
      "skill": "Linear Regression",
      "difficulty": "Hard",
      "question": "A linear model predicts the value $y=4.6x+18$ for a data set. Which statement best interprets the number 4.6?",
      "explanation": "In slope-intercept form $y=mx+b$, the coefficient of $x$ is the slope. A slope of 4.6 means the predicted response increases by 4.6 units for every 1-unit increase in the explanatory variable.",
      "answerEncoded": "Qg==",
      "title": "Interpreting a linear model",
      "options": [
        "The predicted value of $y$ when $x=0$",
        "For each increase of 1 unit in $x$, the predicted value of $y$ increases by 4.6 units",
        "The predicted value of $x$ when $y=0$",
        "The predicted value of $y$ increases by 18 units for each increase of 1 unit in $x$"
      ],
      "estimatedTime": 110,
      "tags": [
        "linear-model",
        "slope",
        "intercept"
      ]
    },
    {
      "id": "M08-Q014",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Absolute Value Equations",
      "difficulty": "Hard",
      "question": "How many distinct real solutions does the equation $|2x-5|=x+1$ have?",
      "explanation": "The right side must be nonnegative, so $x\\ge -1$. Split into cases. If $2x-5\\ge0$, then $2x-5=x+1$, giving $x=6$, which is valid. If $2x-5\u003c0$, then $-(2x-5)=x+1$, so $-2x+5=x+1$, giving $x=4/3$, also valid. There are 2 distinct solutions.",
      "answerEncoded": "Qg==",
      "title": "Absolute value equation",
      "options": [
        "0",
        "2",
        "1",
        "3"
      ],
      "estimatedTime": 95,
      "tags": [
        "absolute-value",
        "equations"
      ]
    },
    {
      "id": "M08-Q015",
      "type": "mcq",
      "domain": "Problem-Solving and Data Analysis",
      "skill": "Probability",
      "difficulty": "Hard",
      "question": "A bag contains 5 red, 4 blue, and 3 green marbles. Two marbles are selected at random without replacement. What is the probability that both marbles are the same color?",
      "explanation": "There are $\\binom{12}{2}=66$ equally likely pairs. Same-color pairs number $\\binom{5}{2}+\\binom{4}{2}+\\binom{3}{2}=10+6+3=19$. The probability is $19/66$.",
      "answerEncoded": "Qw==",
      "title": "Probability without replacement",
      "options": [
        "$\\frac{1}{6}$",
        "$\\frac{19}{66}$",
        "$\\frac{19}{66}$",
        "$\\frac{5}{18}$"
      ],
      "estimatedTime": 105,
      "tags": [
        "probability",
        "complement"
      ]
    },
    {
      "id": "M08-Q016",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Function Composition",
      "difficulty": "Hard",
      "question": "Functions $f$ and $g$ are defined by $f(x)=2x-3$ and $g(x)=x^2+1$. What is the value of $g(f(4))-f(g(2))$?",
      "explanation": "$f(4)=5$, so $g(f(4))=g(5)=26$. Also, $g(2)=5$, so $f(g(2))=f(5)=7$. The difference is $26-7=19$.",
      "answerEncoded": "Qg==",
      "title": "Function composition",
      "options": [
        "16",
        "19",
        "24",
        "28"
      ],
      "estimatedTime": 100,
      "tags": [
        "function-composition",
        "inverse"
      ]
    },
    {
      "id": "M08-Q017",
      "type": "mcq",
      "domain": "Advanced Math",
      "skill": "Quadratic Discriminant",
      "difficulty": "Hard",
      "question": "For what value of $c$ does the equation $x^2+6x+c=0$ have exactly one real solution?",
      "explanation": "A quadratic has exactly one real solution when its discriminant is zero. Here $b^2-4ac=6^2-4(1)(c)=36-4c$. Set this equal to zero: $36-4c=0$, so $c=9$.",
      "answerEncoded": "Qg==",
      "title": "Discriminant and parameter",
      "options": [
        "6",
        "9",
        "12",
        "18"
      ],
      "estimatedTime": 105,
      "tags": [
        "discriminant",
        "parameter"
      ]
    },
    {
      "id": "M08-Q018",
      "type": "mcq",
      "domain": "Problem-Solving and Data Analysis",
      "skill": "Rates and Proportions",
      "difficulty": "Hard",
      "question": "Machine A completes a job in 6 hours, and machine B completes the same job in 9 hours. Working together at their constant individual rates, how many hours do they need to complete the job?",
      "explanation": "Machine A's rate is $1/6$ job per hour and machine B's rate is $1/9$. Their combined rate is $1/6+1/9=5/18$ job per hour. The time for one job is the reciprocal, $18/5$ hours.",
      "answerEncoded": "Qg==",
      "title": "Combined work rate",
      "options": [
        "$\\frac{5}{3}$",
        "$\\frac{18}{5}$",
        "$\\frac{15}{4}$",
        "$4$"
      ],
      "estimatedTime": 105,
      "tags": [
        "work-rate",
        "proportion"
      ]
    },
    {
      "id": "M08-Q019",
      "type": "numeric",
      "domain": "Advanced Math",
      "skill": "Linear and Quadratic Systems",
      "difficulty": "Hard",
      "question": "A line and a parabola are defined by $y=3x+1$ and $y=x^2-x+5$. The graphs have a repeated intersection root. What is the sum of the $x$-coordinates counting the repeated root twice?",
      "explanation": "Set the equations equal: $3x+1=x^2-x+5$, which rearranges to $x^2-4x+4=0$. This is $(x-2)^2=0$, so the graphs are tangent and have only one distinct intersection, not two. The sum of the x-coordinates counting multiplicity is 4.",
      "answerEncoded": "NA==",
      "title": "Numerical response: intersection coordinate",
      "tolerance": 0.01,
      "estimatedTime": 110,
      "tags": [
        "systems",
        "intersection",
        "quadratic"
      ]
    },
    {
      "id": "M08-Q020",
      "type": "numeric",
      "domain": "Problem-Solving and Data Analysis",
      "skill": "Compound Growth",
      "difficulty": "Hard",
      "question": "An investment account contains $800 and increases by 5% each year. Assuming the rate remains constant and no money is added or withdrawn, what is the account balance, in dollars, after 2 years? Enter your answer to the nearest cent.",
      "explanation": "After 2 years, the balance is $800(1.05)^2=800(1.1025)=882.00 dollars.",
      "answerEncoded": "ODgy",
      "title": "Numerical response: compound growth",
      "tolerance": 0.01,
      "estimatedTime": 110,
      "tags": [
        "exponential-growth",
        "percent"
      ]
    }
  ],
  "description": "Advanced SAT Math practice emphasizing nonlinear equations, functions, equivalent expressions, ratios, statistics, and quantitative reasoning.",
  "targetScore": "740-790",
  "difficulty": "Hard",
  "version": "1.0.0",
  "calculator": "Allowed",
  "shuffleQuestions": false,
  "shuffleOptions": false
};
