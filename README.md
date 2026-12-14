# Build AI Customer Personas

[**Open the interactive workshop**](https://lance-carroll.github.io/learning-module-example/) · 10 slides · 20-minute guided example · Lance Carroll

> **Launch email**<br>
> Introducing Premium. Unlock the features you love.
>
> **Sam, a simulated subscriber**<br>
> Wait, do I need Premium to export my board now? I already do that every Friday.
>
> **Marketer**<br>
> Which words gave you that impression?

This workshop teaches marketing teams to build a reusable ChatGPT agent that answers as one customer. Participants turn a short interview into a persona, show the agent a message, follow up on its interpretation and try a revision. The same customer can respond to a different announcement next week.

## Two ways to participate

- **Explore the example.** Open the workshop in a browser. Try the questions on slide 2 and compare the replies. All on-page responses are scripted and labeled. No sign-in is required.
- **Build along in ChatGPT.** Use a workspace with permission to create agents. Copy the build request on slide 4, check the role, and run the conversation in Preview. Allow additional time for a live build. The **Prompt kit** contains separate builds for three customers, a custom profile builder and role instructions for a one-time rehearsal in a fresh chat.

The page prepares text for you to copy. ChatGPT generates live replies in your workspace. You can paste replies into the workshop and download your notes as Markdown. Entries stay in browser memory until you reload or close the page. Download custom profiles separately. Use only approved, anonymized material.

## Teaching the skill

The central distinction is between **what the customer already knows** and **what the message tells them**. An interview can establish that Sam relies on Friday exports. It cannot establish how Sam will feel about Premium. Put the routine in the profile and let the reaction emerge in conversation.

| Slides | Activity | What the learner practices |
| --- | --- | --- |
| 1–2 · Meet | Try different questions after the same opening reaction. | Notice how a follow-up shapes what the customer tells you. |
| 3–5 · Build | Trace a profile detail to the interview. Configure a private workspace agent. | Separate evidence from assumptions and keep campaign copy out of the permanent role. |
| 6–8 · Converse | Present an email, ask about a phrase and try a revision. | Elicit an interpretation without supplying the intended answer. |
| 9–10 · Reuse | Show the same message to three customers, then a new message to Sam. | Distinguish the influence of the profile from the influence of the words. |

**Why try the revision twice?** Asking in the same conversation lets the customer explain what changed. A fresh conversation tests what the revision communicates without the marketer’s earlier explanation. The difference is a practical lesson in managing context.

**Why three separate agents?** A longtime subscriber, a trial user and a former customer bring different prior knowledge to the same email. Separate agents make those assumptions easier to inspect and maintain. The panel surfaces questions for real customers. Its responses cannot measure demand or predict conversion.

## Facilitation and assessment

Select **Instructor** inside the workshop for a timed guide. During the live exercise, look for four observable skills.

- [ ] The learner can trace a profile detail to a source and name something the customer cannot know.
- [ ] The agent sustains a first-person perspective even when asked to rewrite the copy.
- [ ] The learner asks a follow-up that leaves the answer open.
- [ ] The learner explains an edit using the customer’s reply and identifies an assumption to check with real people.

For a transfer check, have the learner reopen the saved agent with a new announcement. Ask which part of the response came from the profile and which came from the message. Completing the scripted path alone does not demonstrate agent configuration.

At the next campaign, ask which agents the team reused, what they changed in the copy and what they learned from actual customers. Record whether participants had a chance to reuse the agent. These are proposed measures. The workshop collects no analytics.

## Team use

Start privately. Keep customer material out of public repositories. Have a designated owner review the evidence, permissions and role boundaries before sharing. Refresh the profile when the product or customer relationship changes. See [OpenAI’s workspace agent guide](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business) for current setup and access options.

## Running locally

Download and extract the repository, then open `index.html`. Keep the fonts and other files together. No server, API key or build step is required.

- `personas.js` holds fictional source notes, scripted responses and reusable instructions.
- `workshop.js` controls the slides, profile builder and downloads.
- `workshop.css` defines the typography and responsive layout.

Lance Carroll developed this independent educational prototype with ChatGPT and Codex for lesson design, drafting, implementation and testing. All product details, interviews and customer identities are fictional. The workshop is unaffiliated with OpenAI.
