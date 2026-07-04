<!-- managed:linked-repos -->
## Linked Repositories
- DevonJaBrown/skills-introduction-to-github
- DevonJaBrown/DevonJaBrown
<!-- /managed:linked-repos -->

# Cadence AI — Team Workflow

## Repository Strategy
- All product code lives in the connected GitHub repositories.
- The website lives at `/home/team/shared/site` and serves on port 3000.
- Design assets live in `/home/team/shared/` and get committed to the repo.

## Branching & PRs
- **Never commit directly to `main`**.
- Work in feature branches named `feature/<short-description>`.
- Push regularly and open a Pull Request for review.
- The lead reviews and merges PRs using `gh pr merge` (squash merge).
- Keep PRs focused — one logical change per PR.

## Code Quality
- Test your work before submitting for review.
- Include a brief summary in the PR description: what changed, why, and how to verify.
- The engineer chooses the tech stack — optimize for shipping velocity.

## Task Lifecycle
1. Lead creates and assigns tasks via the board.
2. Members work on assigned tasks, committing to feature branches.
3. When done, members submit `finish_task` with a result summary and PR URL (if code was involved).
4. Lead reviews: approves and merges, or rejects with feedback.