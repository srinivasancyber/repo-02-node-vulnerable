# Zero-day / vulnerable-dependency scanner test pack

Purpose: check that your scanner and dashboard detect known-vulnerable components, classify them Affected vs Not Used, and close them after a fix.
Use a PRIVATE test repo only. Do not deploy this code. It contains no exploit code, only vulnerable dependency versions and benign static code.

## Important: what this tests
A true zero-day cannot be created in advance. Scanners and radar feeds detect it when a new advisory matches a component in your SBOM. This pack tests the same pipeline using older, well-known CVEs: SBOM -> advisory match -> reachability -> alert -> fix -> re-scan.
CVE-to-version mappings were written from memory: confirm each in your scanner or the GitHub Advisory Database.

## Upload
1. Create a private repo (or add one folder per existing test repo).
2. Copy node-app, python-app, java-app, dotnet-app and expected-results.csv. Commit and push to the default branch.
3. Trigger a scan in the scanner and refresh the dashboard.

## Expected result on first scan (8 components)
- Affected (used in code): 5 (lodash, PyYAML, requests, log4j-core, Newtonsoft.Json)
- Not Used (declared only): 3 (minimist, mongoose, System.Text.Encodings.Web)
- Severity differs per tool; compare class and context, not just severity.
See expected-results.csv for the full list.

## Re-run test (dashboard should change)
1. Bump one Affected component to its fixed version (e.g. lodash to 4.17.21), commit, push, re-scan.
2. Expect: that issue closes or shows Fixed; the Affected count drops from 5 to 4; the total drops accordingly.
3. Revert the bump and re-scan: the issue should reopen.
4. Make a Not Used component used (add require('minimist') to node-app/index.js): its class should move to Affected.

## Zero-day drill (alert speed)
1. Find a CVE published in the last few days for an npm, PyPI, Maven or NuGet package (GitHub Advisory Database, CISA KEV).
2. Pin the affected version in a test repo, commit, and note the time.
3. Record how long the tool takes to show Affected or Not Affected, and whether it alerts without a manual scan.
4. Log: time to alert, verdict, owner, SLA, and whether the verdict matches the code.

## Cleanup
Delete the repo or folders after testing so these findings do not pollute production dashboards.
