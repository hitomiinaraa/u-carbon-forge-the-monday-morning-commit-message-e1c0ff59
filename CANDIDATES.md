# Candidates

1. revert: undo Friday's deploy that passed staging, survived the weekend, and met real users on Monday.
2. fix(config): point production back at production after Friday's copy-paste visited staging.
3. fix(cache): stop serving Friday's prices to Monday's customers.
4. fix(dns): restore the record whose TTL expired just as Monday traffic arrived.
5. fix(db): add the index the migration skipped because Sunday traffic was too polite to complain and Monday traffic was not.
6. fix(cron): run the Monday job once, not once per timezone that remembered it.
7. fix(deps): pin the parser update that started rejecting every Monday invoice.
8. fix(flags): disable the rollout scheduled for Monday that pointed production at the staging database.
9. fix(tls): renew the certificate that expired Sunday and waited for Monday to matter.
10. fix(api): raise the rate limit that mistook Monday morning for an attack.
11. fix(queue): stop retrying Friday's failed jobs all at once on Monday morning.

## Tournament summary

Each candidate was checked as plain text with one sentence, no emoji, and a length inside the limit. I compared every pair in both orders, using commit-message fit first, then the laugh, plausibility, quick readability, and freshness. The database-index line won because it sounds like a real fix, gives a believable reason the fault hid until Monday, and lands the Sunday-versus-Monday contrast without slowing the read.

Winner: fix(db): add the index the migration skipped because Sunday traffic was too polite to complain and Monday traffic was not.
