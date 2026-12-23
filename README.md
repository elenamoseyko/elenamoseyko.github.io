# Applied AI Lab

[Open the portfolio](https://elenamoseyko.github.io/) · [Elena Moseyko](https://elenamoseyko.com/) · [Case studies](https://elenamoseyko.com/case-studies/)

Explore healthcare claims, payment integrity, veterinary authorization, glucose forecasts, sales follow-up and clinical research. The demos run in your browser without a sign-in or API key.

| Project | Try it | Implementation |
| --- | --- | --- |
| [Healthcare Claims Intelligence](https://elenamoseyko.github.io/claims-ai-agent/) | Trace a synthetic PDF to 144 records and investigate why December payments fell much more than enrollment. | [Claims analytics](https://github.com/elenamoseyko/claims-ai-agent) · [Document AI](https://github.com/elenamoseyko/claims-document-ai-pdf-extract) |
| [Healthcare Fraud & Payment Integrity AI](https://elenamoseyko.github.io/healthcare-payment-integrity/) | Compare three ways to rank synthetic claims and see how review capacity affects the number of issues and dollars identified. | [Code](https://github.com/elenamoseyko/healthcare-payment-integrity) · [Methods](https://github.com/elenamoseyko/healthcare-payment-integrity/blob/main/docs/methods.md) |
| [Prior Authorization Decision Simulator](https://elenamoseyko.github.io/Auto-Approval-Prior-Authorization-ML/) | Compare two approval thresholds on 557 fictional veterinary requests, inspect changes and estimate monthly costs. | [Code](https://github.com/elenamoseyko/Auto-Approval-Prior-Authorization-ML) · [Model governance](https://github.com/elenamoseyko/Auto-Approval-Prior-Authorization-ML/blob/main/MODEL_GOVERNANCE.md) |
| [Glucose Intelligence](https://elenamoseyko.github.io/glucose-intelligence/) | Change lunch carbohydrates for six virtual adults and compare glucose forecasts with a last-reading baseline. | [Code](https://github.com/elenamoseyko/glucose-intelligence) · [Evaluation](https://github.com/elenamoseyko/glucose-intelligence#evaluation) |
| [LeadThread AI](https://elenamoseyko.github.io/Leadthread-AI/) | Review sales commitments, [compare rules with an LLM](https://elenamoseyko.github.io/Leadthread-AI/#compare) and [estimate first-year ROI](https://elenamoseyko.github.io/Leadthread-AI/#roi). | [Code](https://github.com/elenamoseyko/Leadthread-AI) · [Architecture](https://github.com/elenamoseyko/Leadthread-AI/blob/main/ARCHITECTURE.md) |
| [Clinical Knowledge Assistant](https://elenamoseyko.github.io/clinical-knowledge-assistant/) | Ask a general question about HER2 research and follow the answer back to a public source. | [Code](https://github.com/elenamoseyko/clinical-knowledge-assistant) · [Evaluation](https://github.com/elenamoseyko/clinical-knowledge-assistant#evaluation) |

## Run the portfolio locally

Run `python3 -m http.server 8000 --bind 127.0.0.1` at the root of this repository. Visit [localhost](http://127.0.0.1:8000/). The project links open the published demos in separate tabs.

GitHub Pages serves the static files from the root of the main branch. Each demo lives in its own repository and deploys independently. The previews in `index.html` show condensed examples of the demo results. Update the examples there if the underlying scenarios or sources change.

The [claims preview](https://elenamoseyko.github.io/#claims) compares December 2018 with the monthly average for January–November. Each pair in `claims-preview.js` contains one month's enrollment and paid cents summed across the four plans in the [synthetic PDF extraction](https://github.com/elenamoseyko/claims-document-ai-pdf-extract/blob/main/docs/extracted.json). Count each plan's enrollment once. All three providers share that denominator, so average provider PMPM equals total paid dollars divided by enrollment and then by three. The chart starts at zero and scales to each measure's maximum. Refresh both the monthly pairs and the fallback chart in `index.html` if the source changes.

The [payment integrity preview](https://elenamoseyko.github.io/#payment-integrity) passes the weekly review limit and selected measure to the dashboard. In `payment-integrity-preview.js`, each capacity maps to three pairs of issue counts and excess cents in the order XGBoost, rules and Isolation Forest. Bars show the share of all simulated issues or excess in the [2022 test set](https://github.com/elenamoseyko/healthcare-payment-integrity/blob/main/reports/cms.json). Update the totals, pairs and fallback values in `index.html` together when the simulation changes.

The [interactive threshold preview](https://elenamoseyko.github.io/#prior-authorization) passes the selected percentage to the simulator via `?threshold=`. It uses aggregate counts in `prior-authorization.js` so the portfolio can load without fetching individual requests. If the [synthetic replay](https://github.com/elenamoseyko/Auto-Approval-Prior-Authorization-ML/blob/main/docs/replay.json) changes, refresh the sample size, the preview text and the 61 pairs of counts. Each pair gives the number of scores at or above the cutoff and the number of recorded denials among those requests, in order from 40% through 100%.

The [glucose preview](https://elenamoseyko.github.io/#glucose) carries the lunch selection into the dashboard via `?lunch=`. The five cases in `glucose-preview.js` use the [Adult 01 replay](https://github.com/elenamoseyko/glucose-intelligence/blob/main/data/adult-1.json) from 12:30 to 3:30 PM. Each pair contains `cgm.slice(162, 199)` and `caseData['30'].slice(150, 187)`. The 12 extra CGM samples precede midnight. If the data change, refresh the series and the fallback chart in `index.html`.
