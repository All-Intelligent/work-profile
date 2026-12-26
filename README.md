# Work profile – All Intelligent

Two questionnaires for reflection and team discussion, in one installable web app.

**Pilot version,** shared by link with volunteers. Not for hiring, assessment or promotion. Search engines are asked not to list it.

| Test | Language | Content |
|---|---|---|
| Detailed work profile (`detailed.html`) | English | 104 statements, 26 facets, detailed report, answer check, PDF |
| Profil au travail (`profil.html`) | French | 77 homemade questions: personality, management style, motivations, PDF and image |

## Privacy

Answers stay in the browser. There is no account, tracking or database, and closing a test erases its answers. Netlify hosts the pages and receives the usual technical data of any web visit, such as the IP address.

## Sources of the English test

- **Statements and scoring:** Johnson, J. A. (2014). Measuring thirty facets of the Five Factor Model with a 120-item public domain inventory. *Journal of Research in Personality, 51*, 78–89. Items from the public-domain [International Personality Item Pool](https://ipip.ori.org/).
- **Comparison sample:** Kajonius, P. J., & Johnson, J. A. (2019). [Assessing the structure of the Five Factor Model of Personality (IPIP-NEO-120) in the public domain](https://doi.org/10.5964/ejop.v15i2.1671). *Europe's Journal of Psychology, 15*(2), 260–275. CC BY 4.0.
- **Job performance figures and some definitions (paraphrased):** Judge, T. A., et al. (2013). [Hierarchical representations of the five-factor model](https://doi.org/10.1037/a0033901). *Journal of Applied Psychology, 98*(6), 875–925.
- **Facet descriptions:** paraphrased from John A. Johnson's IPIP-NEO report text.
- **Answer check:** Huang, J. L., et al. (2012). Detecting and deterring insufficient effort responding to surveys. *Journal of Business and Psychology*.

## Limits

- Depression, Anxiety, Immoderation and Liberalism were removed, so this is an adapted version. It has not been validated.
- The comparison sample is made of US volunteers. It is not a French, European or workplace norm.
- The French test was written for this project. Its questions have not been tested on a population.

## How it works

Plain HTML, no build step. `sw.js` provides offline use. The app is sent to Netlify by hand after a change; it does not update by itself (settings in `netlify.toml`). PDF export uses [jsPDF](https://github.com/parallax/jsPDF) 2.5.1 (MIT, see `LICENSE-jspdf.txt`).
