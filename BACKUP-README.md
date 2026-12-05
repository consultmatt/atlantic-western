# Backup: Pre-Edit Baseline

This branch (`backup/pre-edit-baseline-2025-12-04`) captures the restored Atlantic Western site as of December 4, 2025, after all original content was recovered from the source zip and the ServiceDetail layout was aligned with the live site.

**Commit:** `ca2670879a67e20bd97803aa38813a355a50bdce`

To restore from this backup:
```bash
git checkout backup/pre-edit-baseline-2025-12-04
# or reset main to this point:
git checkout main
git reset --hard backup/pre-edit-baseline-2025-12-04
```
