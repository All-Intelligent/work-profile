# Work profile – All Intelligent

Tests in English and French, for reflection and team discussion, in an installable web app.

**Pilot version,** shared by link with volunteers. Not for hiring, assessment or promotion. Search engines are asked not to list it.

| Test | Language | Content |
|---|---|---|
| Detailed work profile (`detailed.html`) | English | 104 statements, 26 facets, detailed report, answer check, PDF |
| Profil au travail (`profil.html`) | French | The same statements, scoring and report, in a published French translation |
| Management styles (`management.html`) | English and French | Leadership Style Survey (Clark, 1998): 30 statements, 3 styles, not validated. French translated for this app |
| Interpersonal style (`circle.html`) | English and French | IPIP-IPC: 32 statements, 8 styles on a circle of dominance and warmth. 26 French statements were translated or reworded for this app |
| DISC (`disc.html`) | English and French | OSPP DISC Assessment Test 1.0: 16 statements, 4 types, little scientific support |
| Decision-making style (`decision.html`) | English and French | GDMS: 25 statements, 5 styles. French translated for this app |
| Under pressure: work situations (`situations.html`) | English and French | Reflection exercise: 3 situations, each with a self-rating and 4 options. No score, nothing stored, not part of the combined synthesis. Written for this app, not published or validated |
| Mirror (`mirror.html`) | English and French | Exercise: the person estimates the four DISC styles, then compares the estimate with their DISC result. No score, not part of the combined synthesis. Written for this app, not published or validated. It is not the "mirror" graph of commercial DISC reports |
| Combined synthesis (`synthesis.html`) | English and French | Compares the results of at least two tests: four axes, agreements, contrasts and stretch zones, all written for this app |

## Look

`look.js` and `look.css` are shared by every page: light and dark themes (the device's setting until the person chooses), one drawing and one short description per test. The wolf next to a summary always has the same expression, and is not used in the exports.

`charts.js` holds the charts: the tests at a glance, the 26 facets on one screen and the mirror, on screen and in the PDF exports. They only show saved scores. The facet averages are the same published values as in the work profile pages.

## Privacy

Answers stay in the browser. There is no account, tracking or database, and closing a test erases its answers. Computed scores, the list of completed tests the text of the "Working with me" guide and the mirror estimate and notes stay on the device (`localStorage`, see `store.js`) for the combined synthesis, even after the app is closed, until "Reset" is pressed. The theme chosen also stays on the device, and "Reset" does not change it. Anyone who opens the app on that device can see the synthesis. GitHub Pages hosts the pages and receives the usual technical data of any web visit, such as the IP address.

### Help and tutorial

`help.js` adds a "?" button to every page and a five-step tutorial, offered on the home page until it is seen or declined. Both open over the page, because leaving a test erases the answers in progress. Only the fact that the tutorial was seen is kept on the device.

### Voice

`voice.js` adds two options to every test, both off by default: reading the statements aloud, only with voices installed on the device, and answering by voice. Speech recognition is done by the browser (Web Speech API). It runs on the device where the browser offers it; otherwise, as in Chrome for Android, the sound may be sent to the browser maker's service. The page says so before opening the microphone. The app records and stores no audio. The two choices stay on the device.

## Sources

Also shown in the app, in English and French, in `references.html`. Keep the two in step.

- **Statements and scoring:** Johnson, J. A. (2014). Measuring thirty facets of the Five Factor Model with a 120-item public domain inventory. *Journal of Research in Personality, 51*, 78–89. Items from the public-domain [International Personality Item Pool](https://ipip.ori.org/).
- **French statements and facet names:** Thiry, B., & Piolti, M. (2023, February 12). [IPIP NEO 300, adapation française européenne](https://benjaminthiry.netlify.app/posts/2023-02-12-ipipneo300fr/), adapted from Mathew Gravel's translation. [List on the IPIP site](https://ipip.ori.org/ipipneo_300fr.htm). That list repeats statement 170 and omits 174 ("Think highly of myself"), so that one comes from [Gravel's list](https://ipip.ori.org/FrenchCanadian300-Item-IPIP-NEO.htm). Neither page states conditions of use. The facet they call "Témérité" is shown as "Goût de l'aventure".
- **Management styles:** [Leadership Style Survey](https://www.knowledgejump.com/leader/survstyl.html) by Donald Clark (1998, updated 2015), under [CC BY-NC 2.0](https://creativecommons.org/licenses/by-nc/2.0/). **The survey and its French translation in `management.html` may only be reused for non-commercial purposes, with credit to Donald Clark.** Changes: French translation, slider, on-screen scoring and layout.
- **DISC:** [OSPP DISC Assessment Test 1.0](https://openpsychometrics.org/tests/ODAT/development/), Open-Source Psychometrics Project, under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). **`disc.html` is shared under the same licence:** non-commercial use, with credit, same terms for adaptations. Changes: French translation, statement order, slider, scoring, layout and summary.
- **Decision-making style:** General Decision-Making Style (GDMS), Scott, S. G., & Bruce, R. A. (1995). [Decision-making style: The development and assessment of a new measure](https://doi.org/10.1177/0013164495055005017). *Educational and Psychological Measurement, 55*(5), 818–831. English statements from the appendix of Alacreu-Crespo, A., et al. (2019). [Spanish validation of General Decision-Making Style scale](https://doi.org/10.1017/S1930297500005453). *Judgment and Decision Making, 14*(6), 739–751, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). That article does not say whether Scott and Bruce or their publisher gave permission; the page will be removed if they object. Changes: French translation, statement order, instructions, slider, scoring, layout and style descriptions.
- **Under pressure: work situations:** no published source. The situations, the options, the trade-offs and the habits were written for this app, with AI assistance.
- **Decision-making styles and competence:** Bruine de Bruin, W., Parker, A. M., & Fischhoff, B. (2007). [Individual differences in adult decision-making competence](https://doi.org/10.1037/0022-3514.92.5.938). *Journal of Personality and Social Psychology, 92*(5), 938–956.
- **Interpersonal style:** Markey, P. M., & Markey, C. N. (2009). [A brief assessment of the interpersonal circumplex: The IPIP-IPC](https://doi.org/10.1177/1073191109340382). *Assessment, 16*(4), 352–361. [Scoring key](https://ipip.ori.org/newIPIP-IPCScoringKey.htm). Averages from Study 1 (501 adults). The neutral style names and short descriptions were written for this app.
- **Comparison sample:** Kajonius, P. J., & Johnson, J. A. (2019). [Assessing the structure of the Five Factor Model of Personality (IPIP-NEO-120) in the public domain](https://doi.org/10.5964/ejop.v15i2.1671). *Europe's Journal of Psychology, 15*(2), 260–275. CC BY 4.0.
- **Job performance figures and some definitions (paraphrased):** Judge, T. A., et al. (2013). [Hierarchical representations of the five-factor model](https://doi.org/10.1037/a0033901). *Journal of Applied Psychology, 98*(6), 875–925.
- **Facet descriptions:** paraphrased from John A. Johnson's IPIP-NEO report text.
- **Answer check:** Huang, J. L., et al. (2012). Detecting and deterring insufficient effort responding to surveys. *Journal of Business and Psychology*.

## Limits

- Depression, Anxiety, Immoderation and Liberalism were removed, so this is an adapted version. It has not been validated.
- The comparison sample is made of US volunteers. It is not a French, European or workplace norm.
- The French translation has not been validated, and French answers are compared with people who answered in English.
- The answer labels, report and summary in French were translated for this project.
- Answers are given on a slider with no handle until the first tap. The published tests did not use one.

## Speed check

The five tests show a note when the average time to the first answer is under 1.5 seconds per statement, a limit suggested for short statements in the [SIOP white paper on insufficient effort responding](https://www.siop.org/wp-content/uploads/2025/07/Insufficient-Effort-Responding-to-Psychological-Assessments.pdf). A pause counts as 10 seconds at most, which is our own rule. The note never blocks a result. Times stay in memory; only whether the note applies is kept with the scores, for the synthesis.

## Combined synthesis

Everything in `synthesis.html` beyond the test results was written for this app, with AI assistance: the four axes, the 13 rules, the overuse traps, the stretch zones and the suggestions. They come from no published source and have not been tested.

- **Four axes** (direction, connection, decision pace, under tension): each test is drawn on the side its results point to, without saying how strongly. One result is enough. "Both sides" means that results point in both directions, even within one test. An axis without results says so, and "under tension" needs the detailed work profile.
- **Agreements, with an overuse trap, and contrasts:** each needs results from at least two tests. Those supported by the most tests come first, and any beyond two can be opened below.
- **Stretch zones:** each needs at least two results, which can come from the same test. The one about seeking agreement is left out when the matching agreement is already shown.
- **"Working with me" guide:** four questions with suggestions drawn from direction, connection, decision pace and a few results. No test measures these preferences, so the suggestions are guesses. Nothing enters the guide unless the person adds or writes it. "Under tension", anger and vulnerability are never used. It can be copied on its own.
- Every point shows the results it is based on.
- The "under tension" axis and the stretch zone on pressure use the anger and vulnerability facets. Both carry a reminder to think before sharing them, on screen and in the exports.

Four statements are identical in the work profile and interpersonal style tests, so part of their agreement is automatic.

## French statements reworded for this app

The published translation (Thiry and Piolti, 2023) was awkward in places, shifted the meaning, or used the masculine where a neutral wording was simple. The two of these statements that also appear in the interpersonal style test were changed there too.

| Published | Used here |
|---|---|
| Je complète les tâches avec succès | Je mène mes tâches à bien |
| Je me sens confortable avec les gens | Je me sens à l'aise avec les gens |
| Je fais beaucoup de choses dans mes temps libres | Je fais beaucoup de choses pendant mon temps libre |
| J'aime prendre ça mollo | J'aime prendre les choses tranquillement |
| J'agis de manière effrénée | J'aime agir avec imprudence |
| J'éprouve de la difficulté à aborder les autres | J'ai du mal à aborder les autres |
| J'ai peur d'attirer l'attention vers moi | J'ai peur d'attirer l'attention sur moi |
| Je demeure calme sous pression | Je reste calme sous pression |
| Je vois une beauté dans les choses que d'autres pourraient ne pas remarquer | Je vois de la beauté dans des choses que d'autres pourraient ne pas remarquer |
| Je n'apprécie pas aller à des musées d'art | Je n'aime pas aller dans les musées d'art |
| J'ai de la difficulté à comprendre les idées abstraites | J'ai du mal à comprendre les idées abstraites |
| Je m'en prends aux autres | Je cherche à me venger des autres |
| Je laisse traîner mes choses | Je laisse traîner mes affaires |
| J'ai de la difficulté à commencer les tâches | J'ai du mal à commencer les tâches |
| J'aime me perdre dans mes idées | J'aime laisser mon imagination s'emballer |
| J'agis de façon téméraire | J'agis de façon folle et déchaînée |
| Je sympathise avec les sans-abri | Je compatis avec les sans-abri |
| J'ai de la sympathie pour les gens plus démunis que moi | J'éprouve de la compassion pour les gens plus démunis que moi |
| Je réalise mes objectifs | Je mets mes plans à exécution |
| Je suis facilement irrité | Je m'irrite facilement |
| Je ne suis pas facilement agacé | Je ne m'agace pas facilement |
| Je me sens seulement à l'aise avec mes amis | Je me sens à l'aise seulement avec mes amis |
| Je ne suis pas dérangé par les situations sociales difficiles | Les situations sociales difficiles ne me dérangent pas |
| Je me sens dépassé par les événements | Je me laisse dépasser par les événements |
| Je parle à plusieurs personnes en soirée | Je parle à beaucoup de personnes différentes en soirée |
| Je suis attaché aux méthodes conventionnelles | Je tiens aux méthodes conventionnelles |
| Je ne suis pas intéressé par les discussions théoriques | Les discussions théoriques ne m'intéressent pas |
| Je suis indifférent aux sentiments des autres | Les sentiments des autres me sont indifférents |
| Je ne suis pas intéressé par les problèmes des autres | Les problèmes des autres ne m'intéressent pas |
| J'adore l'ordre et la constance (DISC only) | J'adore l'ordre et la régularité |
| Je n'ai pas ma langue dans ma poche (interpersonal style only) | J'ai la langue acérée |

## How it works

Plain HTML, no build step. `sw.js` provides offline use. GitHub Pages publishes the files of `main` after every change. Run `sh set-version.sh` before each commit, so that installed copies update. PDF export uses [jsPDF](https://github.com/parallax/jsPDF) 2.5.1 (MIT, see `LICENSE-jspdf.txt`).
