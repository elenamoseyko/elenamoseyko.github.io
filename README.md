# Applied AI Lab

[Open the portfolio](https://elenamoseyko.github.io/) · [Elena Moseyko](https://elenamoseyko.com/) · [Case studies](https://elenamoseyko.com/case-studies/)

Two interactive prototypes explore how a reviewer can verify the evidence behind a suggested action or an answer. Both run locally in the browser without a sign-in or an API key.

| Project | Try it | Implementation |
| --- | --- | --- |
| [LeadThread AI](https://elenamoseyko.github.io/Leadthread-AI/) | Review a fictional sales call and check which promised files appear in the follow-up emails. | [Code](https://github.com/elenamoseyko/Leadthread-AI) · [Architecture](https://github.com/elenamoseyko/Leadthread-AI/blob/main/ARCHITECTURE.md) |
| [Clinical Knowledge Assistant](https://elenamoseyko.github.io/clinical-knowledge-assistant/) | Ask a general question about HER2 research and follow the answer back to a public source. | [Code](https://github.com/elenamoseyko/clinical-knowledge-assistant) · [Evaluation](https://github.com/elenamoseyko/clinical-knowledge-assistant#evaluation) |

## Run the portfolio locally

Run `python3 -m http.server 8000 --bind 127.0.0.1` at the root of this repository. Visit [localhost](http://127.0.0.1:8000/). The project links open the published demos in separate tabs.

GitHub Pages serves the static files from the root of the main branch. Each demo lives in its own repository and deploys independently. The previews in `index.html` show condensed examples of the demo results. Update the examples there if the underlying scenarios or sources change.
