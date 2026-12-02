(function(root){
 const groups=[
  {name:'Logic & set symbols',items:[
   ['Universal quantifier',String.raw`\forall #0,\ #?`],['Existential quantifier',String.raw`\exists #0:\ #?`],['Unique existence',String.raw`\exists! #0:\ #?`],['Empty set',String.raw`\varnothing`],['Power set',String.raw`\mathcal{P}(#0)`],['Infinite cardinal',String.raw`\aleph_{#0}`],['Proper subset',String.raw`#0\subsetneq#?`],['Disjoint union',String.raw`#0\sqcup#?`]
  ]},
  {name:'Algebra & mapping symbols',items:[
   ['Tensor product',String.raw`#0\otimes#?`],['Direct sum',String.raw`#0\oplus#?`],['Semidirect product',String.raw`#0\rtimes#?`],['Normal subgroup',String.raw`#0\trianglelefteq#?`],['Injective map',String.raw`#0\hookrightarrow#?`],['Surjective map',String.raw`#0\twoheadrightarrow#?`],['Element mapping',String.raw`#0\mapsto#?`],['Isomorphism',String.raw`#0\cong#?`]
  ]},
  {name:'Analysis & geometry symbols',items:[
   ['Norm',String.raw`\left\lVert#0\right\rVert`],['Inner product',String.raw`\left\langle#0,#?\right\rangle`],['Floor',String.raw`\left\lfloor#0\right\rfloor`],['Ceiling',String.raw`\left\lceil#0\right\rceil`],['Boundary operator',String.raw`\partial #0`],['Gradient',String.raw`\nabla #0`],['Divergence',String.raw`\nabla\cdot #0`],['Curl',String.raw`\nabla\times #0`],['Exterior product',String.raw`#0\wedge#?`],['Hodge star',String.raw`\star #0`],['Weak convergence',String.raw`#0\rightharpoonup#?`],['Absolute continuity',String.raw`#0\ll#?`]
  ]},
  {name:'Order & asymptotic symbols',items:[
   ['Strict order',String.raw`#0\prec#?`],['Non-strict order',String.raw`#0\preccurlyeq#?`],['Bound up to a constant',String.raw`#0\lesssim#?`],['Asymptotic comparability',String.raw`#0\asymp#?`]
  ]},
  {name:'Proof & special alphabets',items:[
   ['Therefore',String.raw`\therefore`],['Because',String.raw`\because`],['Defined as',String.raw`#0\coloneqq#?`],['Real numbers',String.raw`\mathbb{R}`],['Complex numbers',String.raw`\mathbb{C}`],['Calligraphic letter',String.raw`\mathcal{#0}`],['Fraktur letter',String.raw`\mathfrak{#0}`]
  ]}
 ];
 groups.unshift(...[
 {
  "name": "Algebra 1 — arithmetic & relations",
  "items": [
   [
    "Addition",
    "#0+#?"
   ],
   [
    "Subtraction",
    "#0-#?"
   ],
   [
    "Multiplication dot",
    "#0\\cdot#?"
   ],
   [
    "Multiplication cross",
    "#0\\times#?"
   ],
   [
    "Division",
    "#0\\div#?"
   ],
   [
    "Equals",
    "#0=#?"
   ],
   [
    "Not equal",
    "#0\\ne#?"
   ],
   [
    "Less than",
    "#0<#?"
   ],
   [
    "Greater than",
    "#0>#?"
   ],
   [
    "Less than or equal",
    "#0\\le#?"
   ],
   [
    "Greater than or equal",
    "#0\\ge#?"
   ],
   [
    "Approximately equal",
    "#0\\approx#?"
   ],
   [
    "Plus or minus",
    "#0\\pm#?"
   ],
   [
    "Minus or plus",
    "#0\\mp#?"
   ],
   [
    "Proportional to",
    "#0\\propto#?"
   ],
   [
    "Percent",
    "#0\\%"
   ],
   [
    "Ratio",
    "#0:#?"
   ],
   [
    "Absolute value",
    "\\left|#0\\right|"
   ],
   [
    "Square",
    "#0^2"
   ],
   [
    "Cube",
    "#0^3"
   ],
   [
    "Power",
    "#0^{#?}"
   ],
   [
    "Reciprocal",
    "\\frac{1}{#0}"
   ],
   [
    "Square root",
    "\\sqrt{#0}"
   ],
   [
    "Nth root",
    "\\sqrt[#?]{#0}"
   ],
   [
    "Scientific notation",
    "#0\\times10^{#?}"
   ],
   [
    "Repeating decimal",
    "0.\\overline{#0}"
   ]
  ]
 },
 {
  "name": "Algebra 1 — sets, intervals & functions",
  "items": [
   [
    "Natural numbers",
    "\\mathbb{N}"
   ],
   [
    "Integers",
    "\\mathbb{Z}"
   ],
   [
    "Rational numbers",
    "\\mathbb{Q}"
   ],
   [
    "Irrational real numbers",
    "\\mathbb{R}\\setminus\\mathbb{Q}"
   ],
   [
    "Element of",
    "#0\\in#?"
   ],
   [
    "Not an element of",
    "#0\\notin#?"
   ],
   [
    "Subset or equal",
    "#0\\subseteq#?"
   ],
   [
    "Superset or equal",
    "#0\\supseteq#?"
   ],
   [
    "Union",
    "#0\\cup#?"
   ],
   [
    "Intersection",
    "#0\\cap#?"
   ],
   [
    "Set difference",
    "#0\\setminus#?"
   ],
   [
    "Set complement",
    "#0^{c}"
   ],
   [
    "Set builder",
    "\\left\\{#0\\mid#?\\right\\}"
   ],
   [
    "Open interval",
    "\\left(#0,#?\\right)"
   ],
   [
    "Closed interval",
    "\\left[#0,#?\\right]"
   ],
   [
    "Half-open interval",
    "\\left[#0,#?\\right)"
   ],
   [
    "Infinity",
    "\\infty"
   ],
   [
    "Function value",
    "f\\left(#0\\right)"
   ],
   [
    "Function composition",
    "\\left(f\\circ g\\right)\\left(#0\\right)"
   ],
   [
    "Inverse function",
    "f^{-1}\\left(#0\\right)"
   ],
   [
    "Function mapping",
    "f:#0\\to#?"
   ],
   [
    "Piecewise function",
    "f(x)=\\begin{cases}#0&x<0\\\\#?&x\\ge0\\end{cases}"
   ]
  ]
 },
 {
  "name": "Geometry & coordinate notation",
  "items": [
   [
    "Angle",
    "\\angle #0"
   ],
   [
    "Measured angle",
    "m\\angle #0"
   ],
   [
    "Degree",
    "#0^{\\circ}"
   ],
   [
    "Triangle",
    "\\triangle #0"
   ],
   [
    "Parallel",
    "#0\\parallel#?"
   ],
   [
    "Perpendicular",
    "#0\\perp#?"
   ],
   [
    "Similar",
    "#0\\sim#?"
   ],
   [
    "Line segment",
    "\\overline{#0}"
   ],
   [
    "Ray",
    "\\overrightarrow{#0}"
   ],
   [
    "Line through points",
    "\\overleftrightarrow{#0}"
   ],
   [
    "Arc",
    "\\widehat{#0}"
   ],
   [
    "Ordered pair",
    "\\left(#0,#?\\right)"
   ],
   [
    "Ordered triple",
    "\\left(#0,#?,#?\\right)"
   ],
   [
    "Slope",
    "m=\\frac{\\Delta y}{\\Delta x}"
   ]
  ]
 },
 {
  "name": "Algebra 2 — exponentials & complex numbers",
  "items": [
   [
    "Logarithm",
    "\\log\\left(#0\\right)"
   ],
   [
    "Logarithm with base",
    "\\log_{#?}\\left(#0\\right)"
   ],
   [
    "Natural logarithm",
    "\\ln\\left(#0\\right)"
   ],
   [
    "Natural exponential",
    "e^{#0}"
   ],
   [
    "Exponential function",
    "\\exp\\left(#0\\right)"
   ],
   [
    "Imaginary unit",
    "\\mathrm{i}"
   ],
   [
    "Complex conjugate",
    "\\overline{#0}"
   ],
   [
    "Real part",
    "\\operatorname{Re}\\left(#0\\right)"
   ],
   [
    "Imaginary part",
    "\\operatorname{Im}\\left(#0\\right)"
   ],
   [
    "Complex argument",
    "\\arg\\left(#0\\right)"
   ],
   [
    "Complex modulus",
    "\\left|#0\\right|"
   ],
   [
    "Quadratic formula",
    "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}"
   ],
   [
    "Discriminant",
    "\\Delta=b^2-4ac"
   ],
   [
    "Factorial",
    "#0!"
   ],
   [
    "Binomial coefficient",
    "\\binom{#0}{#?}"
   ],
   [
    "Finite product",
    "\\prod_{#0}^{#?}#?"
   ]
  ]
 },
 {
  "name": "Precalculus — trigonometry",
  "items": [
   [
    "Sine",
    "\\sin\\left(#0\\right)"
   ],
   [
    "Cosine",
    "\\cos\\left(#0\\right)"
   ],
   [
    "Tangent",
    "\\tan\\left(#0\\right)"
   ],
   [
    "Cosecant",
    "\\csc\\left(#0\\right)"
   ],
   [
    "Secant",
    "\\sec\\left(#0\\right)"
   ],
   [
    "Cotangent",
    "\\cot\\left(#0\\right)"
   ],
   [
    "Inverse sine",
    "\\arcsin\\left(#0\\right)"
   ],
   [
    "Inverse cosine",
    "\\arccos\\left(#0\\right)"
   ],
   [
    "Inverse tangent",
    "\\arctan\\left(#0\\right)"
   ],
   [
    "Inverse cosecant",
    "\\operatorname{arccsc}\\left(#0\\right)"
   ],
   [
    "Inverse secant",
    "\\operatorname{arcsec}\\left(#0\\right)"
   ],
   [
    "Inverse cotangent",
    "\\operatorname{arccot}\\left(#0\\right)"
   ],
   [
    "Hyperbolic sine",
    "\\sinh\\left(#0\\right)"
   ],
   [
    "Hyperbolic cosine",
    "\\cosh\\left(#0\\right)"
   ],
   [
    "Hyperbolic tangent",
    "\\tanh\\left(#0\\right)"
   ],
   [
    "Pi constant",
    "\\pi"
   ],
   [
    "Euler constant",
    "e"
   ],
   [
    "Polar coordinates",
    "\\left(r,\\theta\\right)"
   ],
   [
    "Parametric equations",
    "\\begin{cases}x=#0\\\\y=#?\\end{cases}"
   ]
  ]
 },
 {
  "name": "Probability & statistics",
  "items": [
   [
    "Probability",
    "P\\left(#0\\right)"
   ],
   [
    "Conditional probability",
    "P\\left(#0\\mid#?\\right)"
   ],
   [
    "Expected value",
    "\\mathbb{E}\\left[#0\\right]"
   ],
   [
    "Variance",
    "\\operatorname{Var}\\left(#0\\right)"
   ],
   [
    "Standard deviation",
    "\\sigma"
   ],
   [
    "Sample mean",
    "\\overline{x}"
   ],
   [
    "Population mean",
    "\\mu"
   ],
   [
    "Sample standard deviation",
    "s"
   ],
   [
    "Sample proportion",
    "\\widehat{p}"
   ],
   [
    "Permutation count",
    "{}_{#0}P_{#?}"
   ],
   [
    "Combination count",
    "{}_{#0}C_{#?}"
   ],
   [
    "Independent events",
    "#0\\perp#?"
   ]
  ]
 },
 {
  "name": "Calculus 1 — limits & derivatives",
  "items": [
   [
    "Limit at a point",
    "\\lim_{x\\to#0}#?"
   ],
   [
    "Left-hand limit",
    "\\lim_{x\\to#0^{-}}#?"
   ],
   [
    "Right-hand limit",
    "\\lim_{x\\to#0^{+}}#?"
   ],
   [
    "Limit at infinity",
    "\\lim_{x\\to\\infty}#0"
   ],
   [
    "Change in a quantity",
    "\\Delta #0"
   ],
   [
    "Differential",
    "\\mathrm{d}#0"
   ],
   [
    "Leibniz derivative",
    "\\frac{\\mathrm{d}#0}{\\mathrm{d}#?}"
   ],
   [
    "Derivative operator",
    "\\frac{\\mathrm{d}}{\\mathrm{d}x}\\left[#0\\right]"
   ],
   [
    "First derivative prime",
    "#0^{\\prime}"
   ],
   [
    "Second derivative prime",
    "#0^{\\prime\\prime}"
   ],
   [
    "Nth derivative",
    "f^{(#0)}(x)"
   ],
   [
    "Nth Leibniz derivative",
    "\\frac{\\mathrm{d}^{#0}y}{\\mathrm{d}x^{#0}}"
   ],
   [
    "Derivative definition",
    "\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}"
   ],
   [
    "Indefinite integral",
    "\\int #0\\,\\mathrm{d}x"
   ],
   [
    "Definite integral",
    "\\int_{#0}^{#?}#?\\,\\mathrm{d}x"
   ],
   [
    "Evaluation at bounds",
    "\\left.#0\\right|_{#?}^{#?}"
   ],
   [
    "Riemann sum",
    "\\lim_{n\\to\\infty}\\sum_{i=1}^{n}f(x_i^{*})\\Delta x"
   ],
   [
    "Integration constant",
    "C"
   ]
  ]
 },
 {
  "name": "Calculus 2 — integration, sequences & series",
  "items": [
   [
    "Improper integral to infinity",
    "\\int_{#0}^{\\infty}#?\\,\\mathrm{d}x"
   ],
   [
    "Improper integral over real line",
    "\\int_{-\\infty}^{\\infty}#0\\,\\mathrm{d}x"
   ],
   [
    "Integration by parts",
    "\\int u\\,\\mathrm{d}v=uv-\\int v\\,\\mathrm{d}u"
   ],
   [
    "Sequence",
    "\\left\\{a_n\\right\\}_{n=#0}^{\\infty}"
   ],
   [
    "Sequence limit",
    "\\lim_{n\\to\\infty}a_n"
   ],
   [
    "Infinite series",
    "\\sum_{n=#0}^{\\infty}#?"
   ],
   [
    "Finite summation",
    "\\sum_{#0}^{#?}#?"
   ],
   [
    "Partial sum",
    "S_N=\\sum_{n=1}^{N}a_n"
   ],
   [
    "Alternating series",
    "\\sum_{n=1}^{\\infty}(-1)^{n}#0"
   ],
   [
    "Power series",
    "\\sum_{n=0}^{\\infty}a_n(x-#0)^n"
   ],
   [
    "Taylor series",
    "\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(#0)}{n!}(x-#0)^n"
   ],
   [
    "Maclaurin series",
    "\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(0)}{n!}x^n"
   ],
   [
    "Radius of convergence",
    "R"
   ],
   [
    "Converges to",
    "#0\\longrightarrow#?"
   ],
   [
    "Arc length integral",
    "\\int_{#0}^{#?}\\sqrt{1+(f^{\\prime}(x))^2}\\,\\mathrm{d}x"
   ]
  ]
 },
 {
  "name": "Calculus 3 — vectors & multivariable derivatives",
  "items": [
   [
    "Bold vector",
    "\\mathbf{#0}"
   ],
   [
    "Vector components",
    "\\left\\langle#0,#?,#?\\right\\rangle"
   ],
   [
    "Unit vector",
    "\\widehat{\\mathbf{#0}}"
   ],
   [
    "Unit basis i",
    "\\mathbf{i}"
   ],
   [
    "Unit basis j",
    "\\mathbf{j}"
   ],
   [
    "Unit basis k",
    "\\mathbf{k}"
   ],
   [
    "Dot product",
    "\\mathbf{#0}\\cdot\\mathbf{#?}"
   ],
   [
    "Cross product",
    "\\mathbf{#0}\\times\\mathbf{#?}"
   ],
   [
    "Vector magnitude",
    "\\left\\lVert\\mathbf{#0}\\right\\rVert"
   ],
   [
    "Vector-valued function",
    "\\mathbf{r}(t)=\\left\\langle#0,#?,#?\\right\\rangle"
   ],
   [
    "Partial derivative",
    "\\frac{\\partial #0}{\\partial #?}"
   ],
   [
    "Second partial derivative",
    "\\frac{\\partial^2 #0}{\\partial #?^2}"
   ],
   [
    "Mixed partial derivative",
    "\\frac{\\partial^2 #0}{\\partial x\\,\\partial y}"
   ],
   [
    "Higher mixed partial",
    "\\frac{\\partial^{#0+#?}f}{\\partial x^{#0}\\partial y^{#?}}"
   ],
   [
    "Partial derivative subscript",
    "f_{#0}"
   ],
   [
    "Total differential",
    "\\mathrm{d}f=f_x\\,\\mathrm{d}x+f_y\\,\\mathrm{d}y+f_z\\,\\mathrm{d}z"
   ],
   [
    "Directional derivative",
    "D_{\\mathbf{#0}}f"
   ],
   [
    "Gradient vector",
    "\\nabla f=\\left\\langle f_x,f_y,f_z\\right\\rangle"
   ],
   [
    "Jacobian matrix",
    "J_{#0}"
   ],
   [
    "Jacobian determinant",
    "\\frac{\\partial(x,y)}{\\partial(u,v)}"
   ],
   [
    "Hessian matrix",
    "\\nabla^2 #0"
   ],
   [
    "Lagrange multiplier",
    "\\nabla f=\\lambda\\nabla g"
   ]
  ]
 },
 {
  "name": "Calculus 3/4 — multiple integrals & vector calculus",
  "items": [
   [
    "Double integral",
    "\\iint_{#0}#?\\,\\mathrm{d}A"
   ],
   [
    "Iterated double integral",
    "\\int_{#0}^{#?}\\int_{#?}^{#?}#?\\,\\mathrm{d}y\\,\\mathrm{d}x"
   ],
   [
    "Triple integral",
    "\\iiint_{#0}#?\\,\\mathrm{d}V"
   ],
   [
    "Polar area element",
    "\\mathrm{d}A=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta"
   ],
   [
    "Cylindrical volume element",
    "\\mathrm{d}V=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z"
   ],
   [
    "Spherical volume element",
    "\\mathrm{d}V=\\rho^2\\sin\\phi\\,\\mathrm{d}\\rho\\,\\mathrm{d}\\phi\\,\\mathrm{d}\\theta"
   ],
   [
    "Scalar line integral",
    "\\int_{#0}#?\\,\\mathrm{d}s"
   ],
   [
    "Vector line integral",
    "\\int_{#0}\\mathbf{#?}\\cdot\\mathrm{d}\\mathbf{r}"
   ],
   [
    "Closed contour integral",
    "\\oint_{#0}\\mathbf{#?}\\cdot\\mathrm{d}\\mathbf{r}"
   ],
   [
    "Scalar surface integral",
    "\\iint_{#0}#?\\,\\mathrm{d}S"
   ],
   [
    "Surface flux integral",
    "\\iint_{#0}\\mathbf{#?}\\cdot\\widehat{\\mathbf{n}}\\,\\mathrm{d}S"
   ],
   [
    "Closed surface integral",
    "\\oiint_{#0}\\mathbf{#?}\\cdot\\mathrm{d}\\mathbf{S}"
   ],
   [
    "Volume element",
    "\\mathrm{d}V"
   ],
   [
    "Surface area element",
    "\\mathrm{d}S"
   ],
   [
    "Arc length element",
    "\\mathrm{d}s"
   ],
   [
    "Laplacian",
    "\\nabla^2 #0"
   ],
   [
    "Parametric surface",
    "\\mathbf{r}(u,v)=\\left\\langle#0,#?,#?\\right\\rangle"
   ],
   [
    "Unit tangent",
    "\\mathbf{T}"
   ],
   [
    "Unit normal",
    "\\mathbf{N}"
   ],
   [
    "Binormal",
    "\\mathbf{B}"
   ],
   [
    "Curvature",
    "\\kappa"
   ],
   [
    "Torsion",
    "\\tau"
   ]
  ]
 },
 {
  "name": "Calculus 4 — differential equations & linear algebra",
  "items": [
   [
    "Time derivative dot",
    "\\dot{#0}"
   ],
   [
    "Second time derivative",
    "\\ddot{#0}"
   ],
   [
    "Ordinary differential equation",
    "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=#0"
   ],
   [
    "Second-order differential equation",
    "y^{\\prime\\prime}+#0y^{\\prime}+#?y=#?"
   ],
   [
    "Initial condition",
    "y\\left(#0\\right)=#?"
   ],
   [
    "Laplace transform",
    "\\mathcal{L}\\left\\{#0\\right\\}(s)"
   ],
   [
    "Inverse Laplace transform",
    "\\mathcal{L}^{-1}\\left\\{#0\\right\\}(t)"
   ],
   [
    "Convolution",
    "\\left(f*g\\right)(#0)"
   ],
   [
    "Fourier transform",
    "\\mathcal{F}\\left\\{#0\\right\\}"
   ],
   [
    "Fourier series",
    "\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos(nx)+b_n\\sin(nx))"
   ],
   [
    "Wronskian",
    "W\\left(#0,#?\\right)"
   ],
   [
    "Matrix determinant",
    "\\det\\left(#0\\right)"
   ],
   [
    "Matrix transpose",
    "#0^{\\mathsf{T}}"
   ],
   [
    "Matrix inverse",
    "#0^{-1}"
   ],
   [
    "Conjugate transpose",
    "#0^{*}"
   ],
   [
    "Matrix trace",
    "\\operatorname{tr}\\left(#0\\right)"
   ],
   [
    "Matrix rank",
    "\\operatorname{rank}\\left(#0\\right)"
   ],
   [
    "Null space",
    "\\operatorname{null}\\left(#0\\right)"
   ],
   [
    "Span",
    "\\operatorname{span}\\left\\{#0\\right\\}"
   ],
   [
    "Identity matrix",
    "I_{#0}"
   ],
   [
    "Zero vector",
    "\\mathbf{0}"
   ],
   [
    "Eigenvalue equation",
    "A\\mathbf{v}=\\lambda\\mathbf{v}"
   ],
   [
    "Matrix exponential",
    "e^{#0}"
   ]
  ]
 },
 {
  "name": "Logic, proofs & common notation",
  "items": [
   [
    "Logical and",
    "#0\\land#?"
   ],
   [
    "Logical or",
    "#0\\lor#?"
   ],
   [
    "Logical not",
    "\\neg #0"
   ],
   [
    "Implies",
    "#0\\implies#?"
   ],
   [
    "If and only if",
    "#0\\iff#?"
   ],
   [
    "Equivalence",
    "#0\\equiv#?"
   ],
   [
    "Does not exist",
    "\\nexists #0"
   ],
   [
    "Such that",
    "#0\\mid#?"
   ],
   [
    "Divides",
    "#0\\mid#?"
   ],
   [
    "Does not divide",
    "#0\\nmid#?"
   ],
   [
    "Modulo",
    "#0\\pmod{#?}"
   ],
   [
    "Ellipsis",
    "\\ldots"
   ],
   [
    "Centered dots",
    "\\cdots"
   ],
   [
    "Vertical dots",
    "\\vdots"
   ],
   [
    "Diagonal dots",
    "\\ddots"
   ],
   [
    "Minimum",
    "\\min\\left\\{#0\\right\\}"
   ],
   [
    "Maximum",
    "\\max\\left\\{#0\\right\\}"
   ],
   [
    "Infimum",
    "\\inf #0"
   ],
   [
    "Supremum",
    "\\sup #0"
   ],
   [
    "Big O",
    "\\mathcal{O}\\left(#0\\right)"
   ],
   [
    "Little o",
    "o\\left(#0\\right)"
   ]
  ]
 }
]);
 const api={groups,entries:groups.flatMap(g=>g.items.map(([label,latex])=>({label,latex,group:g.name})))};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AdvancedMathSymbols=api;
})(typeof globalThis!=='undefined'?globalThis:this);
