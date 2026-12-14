# Test Marketing Messages with AI Agents

**[Launch the interactive workshop](https://lance-carroll.github.io/learning-module-example/)** · 20 minutes with prepared examples · 12 slides · Designed by Lance Carroll

A marketing team has ten subject lines and room to test two. Which messages will get subscribers to click through to its annual report?

In this workshop, participants use a ChatGPT workspace agent to turn subscriber feedback into reader profiles, simulate reactions to draft messages, and produce a shortlist for a live A/B test. They leave with a downloadable test brief that explains their choice and identifies what they still need to learn from real readers.

## Who it’s for

Marketing leads and campaign teams who already use ChatGPT to draft or revise copy and want to build a repeatable review process. No programming experience is required.

- **Follow the worked example** in a browser. No sign-in is required. Select **Instructor** for facilitation notes or **Prompt kit** for the files and reusable instructions.
- **Build along** in a ChatGPT workspace with permission to create agents, read files, and analyze data. Allow extra time for configuration and testing. The workshop supplies the materials. The agent runs in your workspace.

## Why teach it this way?

A subscriber writes, *“I skim my inbox between calls. A topic in the subject helps me decide.”* An agent might reasonably infer that this reader would skip a vague subject line. If it adds that the reader fears a paywall, the explanation can sound just as convincing. Where did that concern come from?

That question is the central teaching move. **Participants practice tracing an AI-generated interpretation back to the words that support it.** They learn to distinguish what a reader said, what the agent inferred, and what a campaign could actually measure.

The lesson keeps the audience, product, and business goal consistent while shifting responsibility to the learner.

| Phase | Learner activity | Teaching purpose |
| --- | --- | --- |
| Setup · 4 min | Define the success metric and configure the Marketing Message Evaluator. | Separate the team’s standing review rules from the inputs that change each campaign. |
| Rehearsal · 6 min | Record a forecast and its rationale before revealing last year’s results. | Make the original reasoning available for inspection after the outcome is known. |
| Review · 5 min | Correct three errors in a deliberately flawed report. | Practice challenging a recommendation even when it sounds plausible. |
| Practice · 5 min | Choose two of ten new drafts and write a test brief. | Apply the method to a fresh decision without a supplied answer. |

<details>
<summary>Instructor notes on the three deliberate errors and the results reveal</summary>

1. **Unsupported objection.** The report invents a concern about price. Ask participants to find the supporting words or remove the claim.
2. **Duplicated evidence.** Two differently named profiles repeat the same subscriber comment. Ask how many independent observations support the recommendation.
3. **Wrong success metric.** B earned more opens, but A earned more unique report clicks per delivered email. Ask participants to calculate both click rates and explain which measure answers the original business question.

A correct forecast can rest on weak evidence. A well-reasoned decision to withhold judgment can be appropriate. Assess the explanation separately from the prediction.

</details>

## Design choices

**Why four comments?** Each participant can read the entire source file and check every claim during a six-minute rehearsal. The comments support two plausible reading priorities. Four comments cannot tell us how common either priority is.

**Why three errors?** Each calls for a different check. The paywall claim tests whether a source supports an inference. The duplicate profiles test whether the evidence is independent. The recommendation tests whether a metric answers the business question. A learner can pass one check and miss the next.

**Why allow similar subject lines?** Comparing two ways to express the same idea can be useful when wording is the variable. The exercise flags several near-duplicates and asks learners to explain the distinction or select a stronger contrast. This feedback uses written rules for the ten practice drafts.

**Why follow up after two weeks?** A team with a weekly production cycle has had two opportunities to try the workflow again. For teams that send less often, follow up after the next eligible campaign. Track whether a second opportunity occurred before interpreting a lack of reuse.

## How to assess learning

**During the workshop**, the page records first attempts and requires learners to correct all three report errors. The facilitator then reviews the downloaded brief, awarding one point for each criterion.

- [ ] The two drafts test meaningfully different ideas.
- [ ] The rationale cites a specific subscriber comment.
- [ ] The hypothesis describes an outcome that could prove it wrong.
- [ ] The brief identifies a limitation or assumption to investigate.

Ask learners to revise missing items until the brief meets all four criteria. To verify **agent-building skill**, have them demonstrate the agent with new files. Check for one row per profile and message, accurate citations, appropriate access, and a request for clarification when the success metric is missing.

**Two weeks later**, ask participants what they reused, changed, or rejected on a new campaign. Report confirmed repeat users as a share of participants with access, alongside the number who did not respond. Use recurring first-attempt errors to choose which example to revise and retest with the next cohort.

This is a proposed evaluation plan. The site has no built-in analytics or central learner records. Download the brief before reloading the page.

## Adapting the exercise for a team

All subscriber comments, campaign messages, and results are fictional. The rehearsal teaches how to check a forecast. It cannot establish the agent’s predictive accuracy.

For a team pilot, use approved, anonymized feedback available before each campaign launched. Replay several past campaigns with outcomes withheld. Record the agent’s forecasts, abstentions, and the team’s usual choices against the same metric. Compare them before deciding where the agent is useful. Keep final approval and live audience testing with the campaign owner.

## Development and product references

Lance Carroll developed this workshop with ChatGPT and Codex. ChatGPT assisted with lesson design, example generation, and critique. Codex assisted with implementation, testing, and publication. The prepared examples are scripted so every learner can inspect the same errors.

See OpenAI’s [workspace agent setup guide](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business) for the builder, Preview, and sharing controls. Confirm available tools and permissions in the teaching workspace before a live session.

## Run locally

Download the repository ZIP, extract it, and open `index.html` in a browser. Keep the `fonts/` folder and other files together. No build step, server, or API key is required for the interactive lesson.

`personas.js` contains the fictional data, agent instructions, and review cases. `workshop.js` controls the lesson sequence, feedback, and downloads. `workshop.css` defines the presentation.

Independent educational prototype by Lance Carroll. This workshop is unaffiliated with OpenAI.
