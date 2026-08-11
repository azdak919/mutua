# Stewards & succession

Living roster for the **official Mutua instance**.  
Not a license. Complements [`MUTUA-STEWARDSHIP-COVENANT.md`](./MUTUA-STEWARDSHIP-COVENANT.md).

## Active stewards

| Handle | Role focus | Since |
|--------|------------|-------|
| [@azdak919](https://github.com/azdak919) | Founding steward — hub, ecosystem integrity | 2026 |

**Target state:** at least **two** active stewards with production access.  
Until a second steward is seated, emergency succession is documented below.

## Seating a steward

1. Public nomination (issue) or invitation by existing steward.  
2. Candidate reads and accepts SOUL + stewardship covenant in writing (PR comment).  
3. Existing stewards confirm (quorum: all active stewards if ≤3; else majority).  
4. Add row here + grant least-privilege access (GitHub, secrets, domains).  
5. Announce in project channel / release notes.

## Emergency succession (single-steward interim)

If the sole active steward is unavailable for **≥ 14 days** without contact:

1. **Trusted break-glass contacts** (update privately + mirror hash here when set):  
   - *To be filled:* second human with recovery codes / org owner invite.  
2. Prefer **transfer of GitHub org/user critical repos** via pre-designated collaborator with `admin` on hub only, not blanket bot tokens.  
3. Any emergency action is logged in a public issue within 7 days of recovery.  
4. Priority one after recovery: seat a second steward.

> TODO for founding steward: name at least one break-glass human and store recovery materials offline.

## Access inventory (checklist)

Stewards must know who holds:

- [ ] GitHub admin on `azdak919/mutua*` repos  
- [ ] `MUTUA_BOT_TOKEN` / deploy secrets (ops)  
- [ ] GitHub Pages / DNS if any  
- [ ] Package registry / domain email if any  

## What stewards do *not* do alone

- Amend SOUL without the public process in [`GOVERNANCE.md`](./GOVERNANCE.md)  
- Inflate or reintroduce founder-facing grade ladders  

## Bot factory (2026-08)

- `bot/*` PRs **ship on green CI** (automerge). No standing review queue for bots.  
- **Operators** of Mutua products own legal fitness for their use-case.  
- Constitution files still require a human: SOUL, stewardship, trademarks, STEWARDS.  

## Related

- SOUL amendment process → GOVERNANCE.md  
- Machines under tutelage → GOVERNANCE.md + mutua-ops sovereign bot  
