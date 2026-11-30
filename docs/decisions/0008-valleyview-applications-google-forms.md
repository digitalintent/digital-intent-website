# 0008: Valleyview applications are collected with Google Forms

- Status: Proposed
- Date: 2026-11-30
- Deciders: Reed McIlwain (decided November 30, 2026; approves in the pull request)
- Spec references: section 4 rule 1, section 7.4, section 7.7, D5, R4

## Context

D5 left open where Valleyview applications are collected. SPEC rule 1 already requires an outbound link to a separate system, never a form on this site. The spec expected a Canadian-hosted tool.

Applications open December 1, 2026. Applicants are Grade 12 students, some of them minors. Early applicants get feedback and can send a stronger application before the deadline.

The organization already runs Google Workspace for its email. Workspace cannot store data in Canada: its data regions cover only the United States and Europe. BC's private sector privacy law (PIPA), which applies to the society, does not require personal information to stay in Canada. It does require that people are told how their information is used, protected and where it may be stored.

## Options considered

1. Google Forms in the organization's Google Workspace. No added cost or vendor, and responses stay in the account that already holds our email. Data is stored in the United States and other countries.
2. A Canadian-hosted survey tool (for example SimpleSurvey). Data stays in Canada. Adds a paid subscription, a new vendor and a second place to manage access.
3. Microsoft Forms. Stores form data in the United States even for Canadian tenants, and adds a second office suite.

## Decision

Option 1.

- The application is a Google Form owned by the organization's Google Workspace, not a personal account. Responses and their spreadsheet stay in that Workspace.
- Only the grant team (team and board members who run the grant) can open the form's responses.
- `/valleyview` links out to the form. The link lives in `content/valleyview.ts` as `current.apply.url`; until it is set, the page shows the pending text. For now Home links to `/valleyview` rather than to the form; this is current practice, not a rule.
- The form has no file upload question, because Google Forms then requires applicants to sign in to a Google account. Applicants share links instead, or email files to the Valleyview address.
- Reapplying means sending a new response. The form asks whether this is an updated application.
- Applications close March 5, 2027.
- Applications are deleted at the end of the school year they were sent in. Before that, the grant team contacts each applicant, who can ask for a copy or ask us to keep their application, for example the recipient or anyone who wants to keep working with us or get mentorship. A kept application stays until its applicant asks for it to be deleted.
- The form opens with a short privacy notice: who reads applications, where Google stores them, how long we keep them and how to ask for them to be deleted. The Privacy page lists Google Forms under services we link to.

## Consequences

- Easier: no new tool or cost, one account to manage, and the grant team already knows Google Forms and Sheets.
- Harder: applications are stored outside Canada, so the privacy notice must say so plainly. Access must be checked whenever the grant team changes.
- Revisit if a funder, partner or school district requires Canadian storage, or if the application needs file uploads without sign-in.
