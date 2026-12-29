# MilestoneEscrowCourt

An Intelligent Contract that escrows GEN for a subjective work milestone
and lets GenLayer validator consensus decide the payout.

## Problem
Freelance and grant milestones are subjective: "was this delivered to the
agreed criteria?" Deterministic contracts cannot judge evidence. Today the
answer is a trusted human, a multisig argument, or paying up front and
hoping.

## How it works
1. `create_milestone(freelancer, title, criteria, deadline_days)` (payable)
   locks GEN in escrow for a named freelancer with written criteria.
2. `submit_delivery(id, evidence_url, summary)` - only the named
   freelancer can submit a public evidence page.
3. Happy path: `confirm_delivery(id)` - client accepts, freelancer is
   paid in full, no jury cost.
4. Dispute path: `adjudicate(id)` - validators fetch the evidence page,
   an LLM jury scores delivery against the criteria, and consensus must
   agree on the exact payout bucket (0 / 2500 / 5000 / 7500 / 10000 bps).
   The contract pays the freelancer that share and refunds the client
   the rest, exactly once.
5. `reclaim_expired(id)` - after the deadline the client reclaims if the
   milestone was never delivered, or delivered but never adjudicated
   (e.g. empty evidence page), so escrow can never lock forever.

## Why GenLayer
The verdict is a subjective, evidence-based judgment. Validators
independently fetch the same evidence and run the same adjudication
prompt; the Equivalence Principle is applied to the payout bucket, a
small well-defined value validators can agree on, instead of free text.
Criteria, summary, and page content are treated as untrusted data, never
instructions, which blocks prompt-injection payout attacks from the
evidence page.

## Safety properties
- Funds move exactly once, only from delivered/expired states.
- Client and freelancer must differ; only the named freelancer delivers.
- Evidence must be a bounded https URL; all text inputs are length-capped.
- Validators must independently reach the identical payout bucket;
  explanations may differ, the bucket that moves money may not.
- If evidence is unreachable, adjudication fails and funds stay locked
  for retry - they are never released on a failed verdict; after the
  deadline the client can reclaim an unresolved milestone.

## Deployment (Studionet, chain 61999)
- Contract: `0xCc5Cd39075aF7cbAa1b93FFc2A67fbA4aBA0cD6a`
- Deploy tx: `0x81bdb7d71e099f30d10a3cf5d741814e5e8cd50da913b0311bc44e3abc4f62a5`
- Explorer: https://explorer-studio.genlayer.com/tx/0x81bdb7d71e099f30d10a3cf5d741814e5e8cd50da913b0311bc44e3abc4f62a5
- Demo milestone #0: create `0x4f872080df8c22f64f3ed7aa61141854785ca982fc74cc4856172ff4f703b89f`,
  delivery `0x3cac4833b5e582c877f1ff3c529014ea93a51c0965e6043938b335e8822037df`

## Run it
```bash
npm install genlayer-js
CHAIN=studionet node deploy/deploy.js   # or testnetClarke once funded
node deploy/demo.js                     # full lifecycle demo
```

## Roadmap
- Multi-milestone projects with per-milestone criteria
- Appeal window with a second jury round before payout finalizes
- Evidence snapshots pinned by hash at submission time
- Frontend for clients/freelancers with wallet sign-in

Demo adjudication tx: `0x6a62f9bf09ebfc8fefcc491b1f2483f13ab62df9aed77e67f95388ab6b99b626` - jury verdict 10000 bps, 1 GEN paid to freelancer, milestone settled.
