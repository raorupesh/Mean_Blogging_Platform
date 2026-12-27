# Mean_Blogging_Platform: engineering guide

## Business requirements

Writers need to publish and schedule posts while readers manage personal bookmarks.

**Required outcome**: Keep drafts separate from public articles and bookmarks private to each reader.

**Acceptance scenario**: Schedule a test article and compare its visibility before and after publication. Bookmark it as one reader and check a second reader’s list.

## Architecture

```mermaid
flowchart LR
    A["Next.js pages"] ==> B["API routes"] ==> C["Drizzle queries"] ==> D["PostgreSQL"] ==> E["Reader feed"]
```

**Implementation and design references**: [app/api](app/api) · [db](db) · [middleware.ts](middleware.ts)

**Design tradeoff**: Publication time depends on consistent clocks. Verify the stored time and rendered local time when changing scheduling logic.

## Software development lifecycle

This is a proposed change and release process. The checks below are acceptance criteria, not a historical test report.

1. **Plan**: Record the affected user journey and a reproducible example of the current behavior. Use the acceptance scenario above as the starting point.
2. **Design**: Identify the boundary that changes in the diagram. Describe the input, expected result and failure behavior before changing the implementation.
3. **Build**: Keep the change and its fixture together. Update the linked reference if the observable behavior changes.
4. **Verify**: Build the Next.js app, exercise login and bookmark flows and rehearse schema changes against a disposable database.
5. **Release and maintain**: Record the revision, environment and observed results. Recheck the acceptance scenario after publication. If it regresses, restore the last verified revision and attach the failing example to the follow-up issue.

## Future enhancements

These proposals are outside the current release commitment.

* **Next**: Add a timezone-aware publication preview for editors.
* **Later**: Add version history with a readable comparison of two drafts.

## Reuse

The [MIT license](LICENSE) covers original contributions by Rupeshwar Rao. Other contributors retain their rights. Third-party code, course materials, datasets, media and dependencies remain subject to their respective terms.
