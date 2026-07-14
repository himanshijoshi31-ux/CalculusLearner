import { Topic, QuizQuestion, FormulaItem } from "../types";

export const syllabusTopics: Topic[] = [
  {
    id: "diff-calc",
    title: "Differential Calculus",
    category: "Differential",
    description: "Successive differentiation, Leibnitz's Theorem, Taylor's & Maclaurin's expansions, and partial derivatives.",
    subtopics: [
      {
        id: "successive-diff",
        title: "Successive Differentiation & Leibnitz's Theorem",
        description: "Finding the nth derivative of algebraic, exponential, trigonometric, and product functions.",
        formulas: [
          { latex: "d^n/dx^n (ax+b)^m = m! / (m-n)! * a^n * (ax+b)^(m-n)", explanation: "nth derivative of a linear polynomial power" },
          { latex: "d^n/dx^n (sin(ax+b)) = a^n * sin(ax + b + nπ/2)", explanation: "nth derivative of sine function (phase shifted by nπ/2)" },
          { latex: "(uv)_n = u_n v + n C_1 u_{n-1} v_1 + n C_2 u_{n-2} v_2 + ... + u v_n", explanation: "Leibnitz's Theorem for derivative of a product of two functions" }
        ],
        keySteps: [
          "Identify the two parts of the product: 'u' (function whose higher derivatives are easy to find) and 'v' (polynomial whose higher derivatives become zero).",
          "Apply Leibnitz's expansion formula term-by-term.",
          "Simplify binomial coefficients and group the derivatives."
        ],
        workedExample: {
          problem: "Find the nth derivative of y = x^2 * e^(3x)",
          steps: [
            {
              title: "Step 1: Assign u and v",
              derivation: "Let u = e^(3x) and v = x^2.\nSince v is a second-degree polynomial, its derivatives after the second order will vanish:\nv = x^2\nv_1 = 2x\nv_2 = 2\nv_3 = v_4 = ... = 0."
            },
            {
              title: "Step 2: Find derivatives of u",
              derivation: "Since u = e^(3x), its consecutive derivatives are:\nu_n = 3^n * e^(3x)\nu_{n-1} = 3^(n-1) * e^(3x)\nu_{n-2} = 3^(n-2) * e^(3x)"
            },
            {
              title: "Step 3: Apply Leibnitz's Theorem",
              derivation: "y_n = u_n*v + n*u_{n-1}*v_1 + [n(n-1)/2]*u_{n-2}*v_2\nSubstitute the values:\ny_n = (3^n * e^(3x)) * x^2 + n * (3^(n-1) * e^(3x)) * (2x) + [n(n-1)/2] * (3^(n-2) * e^(3x)) * 2"
            },
            {
              title: "Step 4: Factorize and Simplify",
              derivation: "Factor out 3^(n-2) * e^(3x):\ny_n = 3^(n-2) * e^(3x) * [ 9x^2 + 6nx + n(n-1) ]"
            }
          ],
          finalAnswer: "y_n = 3^(n-2) * e^(3x) * (9x^2 + 6nx + n^2 - n)"
        }
      },
      {
        id: "partial-diff",
        title: "Partial Differentiation & Euler's Theorem",
        description: "Calculus of multi-variable functions, homogeneous functions, and Euler's theorem on homogeneous functions.",
        formulas: [
          { latex: "u(t*x, t*y) = t^n * u(x, y)", explanation: "Condition for u to be a homogeneous function of degree n" },
          { latex: "x * ∂u/∂x + y * ∂u/∂y = n * u", explanation: "Euler's Theorem for homogeneous functions of degree n" },
          { latex: "x^2 * ∂^2u/∂x^2 + 2xy * ∂^2u/∂x∂y + y^2 * ∂^2u/∂y^2 = n(n-1) * u", explanation: "Second-order Euler's extension" }
        ],
        keySteps: [
          "Check if the given function u(x, y) is homogeneous by substituting x -> tx and y -> ty.",
          "Determine the degree 'n' of the function.",
          "If the function is in the form f(u) = g(x,y)/h(x,y), apply the composite Euler's formula: x * ∂u/∂x + y * ∂u/∂y = n * f(u)/f'(u)."
        ],
        workedExample: {
          problem: "If u = sin^-1((x^2 + y^2)/(x + y)), prove that x * ∂u/∂x + y * ∂u/∂y = tan(u)",
          steps: [
            {
              title: "Step 1: Rewrite the equation",
              derivation: "Let z = sin(u) = (x^2 + y^2) / (x + y).\nWe now analyze z as a function of x and y."
            },
            {
              title: "Step 2: Determine homogeneity of z",
              derivation: "Substitute x -> tx, y -> ty in z:\nz(tx, ty) = ((tx)^2 + (ty)^2) / (tx + ty) = t^2*(x^2 + y^2) / t*(x + y) = t^1 * z(x,y).\nThus, z is a homogeneous function of degree n = 1."
            },
            {
              title: "Step 3: Apply Euler's Theorem to z",
              derivation: "By Euler's theorem:\nx * ∂z/∂x + y * ∂z/∂y = n * z = 1 * sin(u)\nSince z = sin(u), we have:\n∂z/∂x = cos(u) * ∂u/∂x\n∂z/∂y = cos(u) * ∂u/∂y"
            },
            {
              title: "Step 4: Substitute and solve",
              derivation: "Substitute partials into Euler's equation:\nx * (cos(u) * ∂u/∂x) + y * (cos(u) * ∂u/∂y) = sin(u)\nFactor out cos(u):\ncos(u) * (x * ∂u/∂x + y * ∂u/∂y) = sin(u)\nDivide by cos(u):\nx * ∂u/∂x + y * ∂u/∂y = sin(u)/cos(u) = tan(u)"
            }
          ],
          finalAnswer: "x * ∂u/∂x + y * ∂u/∂y = tan(u) (Hence Proved)"
        }
      },
      {
        id: "jacobians",
        title: "Jacobians",
        description: "Functional dependence and coordinate transformations in multiple dimensions.",
        formulas: [
          { latex: "J = ∂(u, v)/∂(x, y) = |∂u/∂x  ∂u/∂y; ∂v/∂x  ∂v/∂y|", explanation: "Jacobian matrix determinant of two variables" },
          { latex: "J * J' = 1", explanation: "Reciprocal property of Jacobians" },
          { latex: "∂(u,v)/∂(x,y) = ∂(u,v)/∂(r,θ) * ∂(r,θ)/∂(x,y)", explanation: "Chain rule of Jacobians" }
        ],
        keySteps: [
          "Express the functions u, v in terms of the independent variables x, y.",
          "Compute all 4 first-order partial derivatives: ∂u/∂x, ∂u/∂y, ∂v/∂x, ∂v/∂y.",
          "Construct the 2x2 determinant and evaluate."
        ],
        workedExample: {
          problem: "Find the Jacobian of the transformation from Cartesian (x, y) to Polar (r, θ) coordinates, where x = r*cos(θ), y = r*sin(θ).",
          steps: [
            {
              title: "Step 1: Set up the partial derivatives",
              derivation: "We need J = ∂(x, y)/∂(r, θ).\nFind partials of x:\n∂x/∂r = cos(θ)\n∂x/∂θ = -r*sin(θ)\n\nFind partials of y:\n∂y/∂r = sin(θ)\n∂y/∂θ = r*cos(θ)"
            },
            {
              title: "Step 2: Construct the Determinant",
              derivation: "J = | ∂x/∂r   ∂x/∂θ |\n    | ∂y/∂r   ∂y/∂θ |\n\nJ = | cos(θ)   -r*sin(θ) |\n    | sin(θ)    r*cos(θ) |"
            },
            {
              title: "Step 3: Evaluate the Determinant",
              derivation: "J = cos(θ) * (r*cos(θ)) - (-r*sin(θ)) * sin(θ)\nJ = r*cos^2(θ) + r*sin^2(θ)\nJ = r * (cos^2(θ) + sin^2(θ))"
            }
          ],
          finalAnswer: "J = r (Since cos^2(θ) + sin^2(θ) = 1)"
        }
      }
    ]
  },
  {
    id: "int-calc",
    title: "Integral Calculus & Multiple Integrals",
    category: "Integral",
    description: "Double and triple integration, Beta and Gamma functions, and volume computations.",
    subtopics: [
      {
        id: "double-integrals",
        title: "Double Integrals & Area",
        description: "Evaluating double integrals over rectangular and non-rectangular regions, change of order of integration.",
        formulas: [
          { latex: "Area = ∬_R dy dx", explanation: "Area of region R using double integration" },
          { latex: "∬_R f(x,y) dy dx = ∬_R' f(r*cosθ, r*sinθ) * r dr dθ", explanation: "Changing Cartesian double integral to Polar coordinates" }
        ],
        keySteps: [
          "Sketch the region of integration R.",
          "Identify the outer constant limits and inner variable limits.",
          "Integrate with respect to the inner variable first, treating the outer variable as a constant.",
          "Integrate the resulting expression with respect to the outer variable."
        ],
        workedExample: {
          problem: "Evaluate ∬ (x^2 + y^2) dy dx over the region bounded by y = x^2 and y^2 = x.",
          steps: [
            {
              title: "Step 1: Find Intersection Points",
              derivation: "Set x^2 = √x => x^4 = x => x(x^3 - 1) = 0.\nPoints of intersection are x = 0 and x = 1.\nThe corresponding curves are y_lower = x^2 and y_upper = √x."
            },
            {
              title: "Step 2: Set up the limits",
              derivation: "For any x between 0 and 1, y varies from x^2 to √x.\nSo, the double integral is:\n∫ [from 0 to 1] { ∫ [from x^2 to √x] (x^2 + y^2) dy } dx"
            },
            {
              title: "Step 3: Integrate with respect to y",
              derivation: "∫ [from x^2 to √x] (x^2 + y^2) dy = [ x^2*y + y^3/3 ] evaluated from x^2 to √x\n= ( x^2*√x + (√x)^3 / 3 ) - ( x^2*(x^2) + (x^2)^3 / 3 )\n= x^(5/2) + (1/3)*x^(3/2) - x^4 - (1/3)*x^6"
            },
            {
              title: "Step 4: Integrate with respect to x",
              derivation: "Now integrate from x=0 to 1:\n∫ (x^(5/2) + (1/3)*x^(3/2) - x^4 - (1/3)*x^6) dx\n= [ (2/7)*x^(7/2) + (1/3)*(2/5)*x^(5/2) - x^5/5 - (1/3)*(x^7/7) ] from 0 to 1\n= 2/7 + 2/15 - 1/5 - 1/21\nFind common denominator (105):\n= (30 + 14 - 21 - 5) / 105 = 18 / 105 = 6 / 35"
            }
          ],
          finalAnswer: "6 / 35"
        }
      },
      {
        id: "beta-gamma",
        title: "Beta & Gamma Functions",
        description: "Improper integrals, properties of Beta and Gamma, and relations between them.",
        formulas: [
          { latex: "Γ(n) = ∫ [0 to ∞] e^-t * t^(n-1) dt", explanation: "Gamma function definition (for n > 0)" },
          { latex: "B(m, n) = ∫ [0 to 1] x^(m-1) * (1-x)^(n-1) dx", explanation: "Beta function definition (for m,n > 0)" },
          { latex: "B(m, n) = (Γ(m) * Γ(n)) / Γ(m + n)", explanation: "Fundamental relation between Beta and Gamma functions" }
        ],
        keySteps: [
          "Convert given integral into standard Beta or Gamma form using appropriate substitution.",
          "Apply the relation B(m, n) = Γ(m)Γ(n)/Γ(m+n).",
          "Use properties like Γ(n+1) = nΓ(n), Γ(n+1) = n! for integers, and Γ(1/2) = √π to simplify."
        ],
        workedExample: {
          problem: "Evaluate ∫ [from 0 to ∞] x^4 * e^(-x^2) dx using Gamma functions.",
          steps: [
            {
              title: "Step 1: Perform Substitution",
              derivation: "Let t = x^2 => x = t^(1/2).\nTherefore, dx = (1/2) * t^(-1/2) dt.\nAs x goes from 0 to ∞, t goes from 0 to ∞."
            },
            {
              title: "Step 2: Express Integral in terms of t",
              derivation: "Substitute x and dx into the integral:\n∫ [0 to ∞] (t^(1/2))^4 * e^(-t) * (1/2 * t^(-1/2)) dt\n= (1/2) * ∫ [0 to ∞] t^2 * e^(-t) * t^(-1/2) dt\n= (1/2) * ∫ [0 to ∞] t^(3/2) * e^(-t) dt"
            },
            {
              title: "Step 3: Map to Gamma function definition",
              derivation: "The standard Gamma definition is Γ(n) = ∫ [0 to ∞] e^-t * t^(n-1) dt.\nHere, n - 1 = 3/2 => n = 5/2.\nSo, the integral is: (1/2) * Γ(5/2)."
            },
            {
              title: "Step 4: Compute Γ(5/2)",
              derivation: "Γ(5/2) = (3/2) * Γ(3/2) = (3/2) * (1/2) * Γ(1/2) = (3/4) * √π.\nTherefore, (1/2) * Γ(5/2) = (1/2) * (3/4) * √π = (3/8) * √π."
            }
          ],
          finalAnswer: "(3/8) * √π"
        }
      }
    ]
  },
  {
    id: "vect-calc",
    title: "Vector Calculus",
    category: "Vector",
    description: "Vector fields, gradient, divergence, curl, line integrals, and fundamental vector theorems.",
    subtopics: [
      {
        id: "grad-div-curl",
        title: "Gradient, Divergence & Curl",
        description: "Differential operations on scalar and vector fields, directional derivatives, solenoidal and irrotational fields.",
        formulas: [
          { latex: "∇ɸ = i*∂ɸ/∂x + j*∂ɸ/∂y + k*∂ɸ/∂z", explanation: "Gradient of scalar field ɸ" },
          { latex: "∇·F = ∂F_x/∂x + ∂F_y/∂y + ∂F_z/∂z", explanation: "Divergence of vector field F (F is Solenoidal if ∇·F = 0)" },
          { latex: "∇×F = det(|i j k; ∂/∂x ∂/∂y ∂/∂z; F_x F_y F_z|)", explanation: "Curl of vector field F (F is Irrotational if ∇×F = 0)" }
        ],
        keySteps: [
          "For Gradient: Apply the Nabla operator term-by-term on the scalar function.",
          "For Divergence: Compute the dot product of Nabla with the vector function. This results in a scalar.",
          "For Curl: Set up the 3x3 determinant matrix with unit vectors in row 1, partials in row 2, and components in row 3, and compute."
        ],
        workedExample: {
          problem: "Show that the vector field F = (y^2*cos(x) + z^3)i + (2y*sin(x) - 4)j + (3xz^2 + 2)k is irrotational, and find its scalar potential.",
          steps: [
            {
              title: "Step 1: Verify Irrotational (Curl = 0)",
              derivation: "Compute Curl(F) = ∇ × F:\nRow 1: i, j, k\nRow 2: ∂/∂x, ∂/∂y, ∂/∂z\nRow 3: y^2*cos(x)+z^3, 2y*sin(x)-4, 3xz^2+2\n\n- i-component: ∂/∂y(3xz^2+2) - ∂/∂z(2y*sin(x)-4) = 0 - 0 = 0\n- j-component: ∂/∂z(y^2*cos(x)+z^3) - ∂/∂x(3xz^2+2) = 3z^2 - 3z^2 = 0\n- k-component: ∂/∂x(2y*sin(x)-4) - ∂/∂y(y^2*cos(x)+z^3) = 2y*cos(x) - 2y*cos(x) = 0.\nSince Curl(F) = 0, the field is irrotational."
            },
            {
              title: "Step 2: Set up Potential Equations",
              derivation: "Since F = ∇ɸ, we have:\n1) ∂ɸ/∂x = y^2*cos(x) + z^3\n2) ∂ɸ/∂y = 2y*sin(x) - 4\n3) ∂ɸ/∂z = 3xz^2 + 2"
            },
            {
              title: "Step 3: Integrate to find ɸ",
              derivation: "Integrate (1) w.r.t x:\nɸ = y^2*sin(x) + xz^3 + f(y, z)\n\nPartially differentiate ɸ w.r.t y and match with (2):\n∂ɸ/∂y = 2y*sin(x) + ∂f/∂y = 2y*sin(x) - 4 => ∂f/∂y = -4 => f(y, z) = -4y + g(z).\nSo, ɸ = y^2*sin(x) + xz^3 - 4y + g(z).\n\nPartially differentiate ɸ w.r.t z and match with (3):\n∂ɸ/∂z = 3xz^2 + g'(z) = 3xz^2 + 2 => g'(z) = 2 => g(z) = 2z + C."
            }
          ],
          finalAnswer: "ɸ = y^2*sin(x) + xz^3 - 4y + 2z + C"
        }
      },
      {
        id: "vector-theorems",
        title: "Green's, Gauss, and Stokes' Theorems",
        description: "Core dimensional theorems connecting line integrals, surface integrals, and volume integrals.",
        formulas: [
          { latex: "∮_C (P dx + Q dy) = ∬_R (∂Q/∂x - ∂P/∂y) dA", explanation: "Green's Theorem in a Plane" },
          { latex: "∬_S F·n dS = ∬∬_V (∇·F) dV", explanation: "Gauss Divergence Theorem" },
          { latex: "∮_C F·dr = ∬_S (∇×F)·n dS", explanation: "Stokes' Theorem" }
        ],
        keySteps: [
          "Identify the theorem requested (Green's for planar boundary lines, Gauss for flux through closed 3D surfaces, Stokes for boundary of open 3D surfaces).",
          "Convert the boundary/surface integral to its corresponding area/volume integral (which is usually much easier to calculate).",
          "Set the appropriate coordinate limits (Cartesian, Cylindrical, or Spherical) and integrate."
        ],
        workedExample: {
          problem: "Verify Gauss Divergence Theorem for F = 4xi - 2y^2j + z^2k taken over the region bounded by x^2+y^2=4, z=0 and z=3.",
          steps: [
            {
              title: "Step 1: Find the Divergence",
              derivation: "∇ · F = ∂/∂x(4x) + ∂/∂y(-2y^2) + ∂/∂z(z^2)\n∇ · F = 4 - 4y + 2z"
            },
            {
              title: "Step 2: Convert to Cylindrical Coordinates",
              derivation: "The region is a cylinder of radius r = 2 and height z from 0 to 3.\nIn cylindrical coordinates:\nx = r*cosθ, y = r*sinθ, z = z.\nVolume element dV = r dz dr dθ.\nLimits: z is [0, 3], r is [0, 2], θ is [0, 2π]."
            },
            {
              title: "Step 3: Set up and Evaluate Volume Integral",
              derivation: "∬∬_V (4 - 4y + 2z) dV = ∫[0 to 2π] ∫[0 to 2] ∫[0 to 3] (4 - 4r*sinθ + 2z) r dz dr dθ\nFirst, integrate w.r.t z:\n[ 4z - 4zr*sinθ + z^2 ] from 0 to 3 = (12 - 12r*sinθ + 9) = 21 - 12r*sinθ.\nNow integrate (21 - 12r*sinθ) * r = 21r - 12r^2*sinθ w.r.t r from 0 to 2:\n[ 21r^2/2 - 4r^3*sinθ ] from 0 to 2 = 42 - 32sinθ.\nFinally, integrate 42 - 32sinθ w.r.t θ from 0 to 2π:\n[ 42θ + 32cosθ ] from 0 to 2π = (84π + 32) - (0 + 32) = 84π."
            }
          ],
          finalAnswer: "84π"
        }
      }
    ]
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    topicId: "successive-diff",
    question: "What is the nth derivative of y = e^(2x)?",
    options: ["e^(2x)", "2^n * e^(2x)", "n^2 * e^(2x)", "2n * e^(2x)"],
    correctIndex: 1,
    explanation: "By differentiating y = e^(2x) repeatedly: y1 = 2 e^(2x), y2 = 4 e^(2x)... each differentiation multiplies by 2, so the nth derivative is 2^n * e^(2x)."
  },
  {
    id: "q2",
    topicId: "partial-diff",
    question: "If u = (x^3 + y^3)/(x^2 + y^2), what is the degree n of this homogeneous function?",
    options: ["3", "2", "1", "0"],
    correctIndex: 2,
    explanation: "Substituting x -> tx and y -> ty gives u(tx, ty) = (t^3(x^3+y^3)) / (t^2(x^2+y^2)) = t^1 * u(x,y). Thus, the degree n is 1."
  },
  {
    id: "q3",
    topicId: "jacobians",
    question: "If J = ∂(u,v)/∂(x,y) and J' = ∂(x,y)/∂(u,v), then the value of J * J' is:",
    options: ["0", "1", "-1", "Infinity"],
    correctIndex: 1,
    explanation: "By the inverse property (reciprocal property) of Jacobians, J * J' = 1."
  },
  {
    id: "q4",
    topicId: "grad-div-curl",
    question: "A vector field F is called solenoidal if its:",
    options: ["Gradient is zero", "Divergence is zero", "Curl is zero", "Line integral is zero"],
    correctIndex: 1,
    explanation: "A vector field is solenoidal if and only if its divergence is zero (∇ · F = 0)."
  },
  {
    id: "q5",
    topicId: "grad-div-curl",
    question: "A vector field is irrotational if its curl is:",
    options: ["Zero vector", "1", "Solenoidal", "Infinity"],
    correctIndex: 0,
    explanation: "A vector field F is irrotational if its curl is the zero vector (∇ × F = 0)."
  },
  {
    id: "q6",
    topicId: "vector-theorems",
    question: "Which theorem relates a line integral around a closed curve to a double integral over the bounded planar region?",
    options: ["Stokes' Theorem", "Gauss Divergence Theorem", "Green's Theorem", "Taylor's Theorem"],
    correctIndex: 2,
    explanation: "Green's Theorem relates a line integral in 2D space to a double integral over the bounded planar region."
  },
  {
    id: "q7",
    topicId: "beta-gamma",
    question: "What is the value of the Gamma function Γ(1/2)?",
    options: ["1/2", "1", "√π", "π"],
    correctIndex: 2,
    explanation: "The value of Γ(1/2) is mathematically proven to be √π."
  },
  {
    id: "q8",
    topicId: "successive-diff",
    question: "In Leibnitz's Theorem, the coefficients of the terms are the same as:",
    options: ["Fibonacci sequence", "Taylor coefficients", "Binomial coefficients", "Fourier coefficients"],
    correctIndex: 2,
    explanation: "Leibnitz's theorem expansion uses binomial coefficients nCr, mirroring the binomial expansion theorem."
  }
];

export const formulaBank: FormulaItem[] = [
  // Successive
  { id: "f1", category: "Successive Differentiation", name: "nth derivative of e^(ax)", latex: "d^n/dx^n (e^{ax}) = a^n e^{ax}", meaning: "Multiplies by 'a' at each step." },
  { id: "f2", category: "Successive Differentiation", name: "nth derivative of sin(ax+b)", latex: "d^n/dx^n (\\sin(ax+b)) = a^n \\sin(ax+b + \\frac{n\\pi}{2})", meaning: "Differentiating sine shifts the phase by 90 degrees (π/2) each time." },
  { id: "f3", category: "Successive Differentiation", name: "nth derivative of cos(ax+b)", latex: "d^n/dx^n (\\cos(ax+b)) = a^n \\cos(ax+b + \\frac{n\\pi}{2})", meaning: "Differentiating cosine shifts phase by 90 degrees each time." },
  { id: "f4", category: "Successive Differentiation", name: "Leibnitz's Formula", latex: "(uv)_n = \\sum_{r=0}^n \\binom{n}{r} u_{n-r} v_r", meaning: "Finds the nth derivative of the product of two functions u and v." },
  // Partial & Euler
  { id: "f5", category: "Partial Differentiation", name: "Euler's Theorem", latex: "x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y} = n u", meaning: "Applies to homogeneous function 'u' of degree 'n'." },
  { id: "f6", category: "Partial Differentiation", name: "Euler's 2nd Order Expansion", latex: "x^2 \\frac{\\partial^2 u}{\\partial x^2} + 2xy \\frac{\\partial^2 u}{\\partial x \\partial y} + y^2 \\frac{\\partial^2 u}{\\partial y^2} = n(n-1)u", meaning: "Extended relation for second-order derivatives." },
  // Jacobian
  { id: "f7", category: "Jacobians", name: "2D Jacobian Definition", latex: "J = \\frac{\\partial(u,v)}{\\partial(x,y)} = \\begin{vmatrix} \\frac{\\partial u}{\\partial x} & \\frac{\\partial u}{\\partial y} \\\\ \\frac{\\partial v}{\\partial x} & \\frac{\\partial v}{\\partial y} \\end{vmatrix}", meaning: "Determinant of partial derivatives for 2D coordinate change." },
  { id: "f8", category: "Jacobians", name: "Spherical Coordinate Jacobian", latex: "J = \\frac{\\partial(x,y,z)}{\\partial(r,\\theta,\\phi)} = r^2 \\sin\\theta", meaning: "Determinant scale factor when converting Cartesian (x,y,z) to Spherical (r,θ,𝜙)." },
  // Integrals
  { id: "f9", category: "Multiple Integrals", name: "Beta & Gamma Relation", latex: "B(m, n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}", meaning: "Connects the Beta function (finite integral) with the Gamma function (infinite integral)." },
  { id: "f10", category: "Multiple Integrals", name: "Gamma Integer Relation", latex: "\\Gamma(n+1) = n!", meaning: "Gamma is a continuous generalization of the factorial operation (for positive integers)." },
  // Vector
  { id: "f11", category: "Vector Calculus", name: "Gauss Divergence Theorem", latex: "\\iint_S \\mathbf{F} \\cdot \\hat{\\mathbf{n}} \\, dS = \\iiint_V (\\nabla \\cdot \\mathbf{F}) \\, dV", meaning: "Converts outward vector flux through a closed surface into volume integration of its divergence." },
  { id: "f12", category: "Vector Calculus", name: "Stokes' Theorem", latex: "\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F}) \\cdot \\hat{\\mathbf{n}} \\, dS", meaning: "Converts work done along a boundary loop into integration of the curl over any open spanning surface." },
  { id: "f13", category: "Vector Calculus", name: "Green's Theorem", latex: "\\oint_C (P \\, dx + Q \\, dy) = \\iint_R \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dA", meaning: "Special 2D planar case of Stokes' theorem connecting boundary curves and flat areas." }
];
