---
"@porcelana/ui": patch
"@porcelana/icons": patch
---

Security maintenance: pin transitive dev dependency `cross-spawn` to `^7.1.0` (GHSA command injection on Windows when spawning batch files). No runtime changes.
