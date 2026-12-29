# Contributing to JobTrail

## 1. Development Workflow

All development work must be associated with a Jira ticket
and performed on a separate working branch.

1. Select a Jira ticket.
2. Update the local main branch.
3. Create and push a working branch.
4. Implement and test changes.
5. Commit and push changes.
6. Create a pull request.
7. Review and squash merge.
8. Delete the working branch.

## 2. Branch Naming Convention

Format: `<type>/<jira-key>-<short-description>`

| Prefix    | Purpose             |
| --------- | ------------------- |
| feat/     | New functionality   |
| fix/      | Bug fixes           |
| docs/     | Documentation       |
| refactor/ | Code restructuring  |
| test/     | Automated testing   |
| chore/    | Maintenance         |
| ci/       | CI/CD configuration |
| build/    | Build configuration |

Examples:

- feat/JT-20-user-login
- fix/JT-21-login-validation
- docs/JT-14-git-conventions

Branch descriptions should use lowercase kebab-case.
Jira ticket keys must remain uppercase.

## 3. Commit Message Convention

JobTrail follows Conventional Commits.

Format: `<type>(<scope>): <description> (<jira-key>)`

The scope is optional.

Examples:

- feat(auth): implement user login (JT-20)
- fix(auth): handle invalid credentials (JT-21)
- docs: establish Git conventions (JT-14)

## 4. Pull Request Convention

Pull request titles follow the same convention as commits.

Each pull request should include:

- Summary of changes.
- Implementation details.
- Testing performed.
- Related Jira ticket.
- Related GitHub issue, if applicable.

## 5. GitHub Issue Linking

Use closing keywords in the pull request description
to automatically close related GitHub issues when merged
into the default branch.

Example:

Closes #1

The Jira ticket key and GitHub issue number serve
different purposes and should be referenced separately.

## 6. Merge Strategy

- Direct pushes to main are prohibited.
- All changes must go through a pull request.
- Squash and merge is the preferred merge strategy.
- Delete remote working branches after merging.
- Resolve outstanding review conversations before merging.

## 7. Jira Automation

| GitHub Event         | Jira Transition         |
| -------------------- | ----------------------- |
| Branch created       | To Do → In Progress     |
| Pull request created | In Progress → In Review |
| Pull request merged  | In Review → Done        |
