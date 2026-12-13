# Amer Karim — Turning a Curve into a Straight Line (تحويل العلاقات إلى خط مستقيم)

An Arabic data-analysis page for the practical exam: how to take the constants of a power law and of an exponential law off a straight-line graph, and how to test the relation with a point that was not used to find them. Lab Data Analyzer covers repeated readings and a least-squares line; the log-log and semi-log conversions were the gap.

Live page: https://amerkarim996.github.io/Amer-Karim-Straight-Line-Form/

## What it does

**Card 1 — y = a xⁿ from a log-log graph.** Plot log y against log x and the line is straight with slope n and intercept log a, so from two points on the line:

    n = log(y₂ / y₁) / log(x₂ / x₁)        a = y₁ / x₁ⁿ

The page reports n, a and the relation itself. The default (1, 2) and (4, 32) give n = 2 and a = 2, which is y = 2x².

**Card 2 — y = a e^(b x) from a semi-log graph.** With log y against x the slope is b:

    b = ln(y₂ / y₁) / (x₂ − x₁)        a = y₁ / e^(b x₁)

The page reports b, a, whether the relation is growing or decaying, and the relation itself. The default (0, 5) and (10, 20) give b = 0.138629 and a = 5. Here x may be zero or negative, since only y has to be positive.

**Card 3 — testing the relation.** With a and n from cards 1 or 2 and a third measured point,

    predicted = a × x₃ⁿ        residual = measured − predicted        error % = residual / predicted × 100

The page reports the prediction, the residual and its percentage. The default 2x² at x = 3 predicts 18, so a measured 18.5 is 2.78 % high, which is the kind of check a lab report wants.

## Refusals (all in Arabic)

- A zero or negative x or y in the power-law card, since a logarithm needs a positive number.
- A zero or negative y in the exponential card, and a zero or negative x in the check card.
- Two points with the same x, which describe a vertical line with no slope to read.
- A coefficient a of zero or less in the check card.
- Anything that is not a number.

## Limits

- Two points define the line exactly, so the page cannot tell you how good the fit is; card 3 tests one more point, and a real fit needs the whole set. That is what Lab Data Analyzer's least squares does.
- The slope is taken between the two points you type, so a misread graph point moves the answer directly.
- Natural logarithms throughout. A graph drawn in log₁₀ gives the same n, but a semi-log slope in log₁₀ is 2.303 times the b here.
- The page does not draw the graph, and it does not handle a relation with an added constant, such as y = a xⁿ + c, which would need a different straight-line form.
- No uncertainty is propagated into n or a, so the numbers are exact for the points given, not a best estimate.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.