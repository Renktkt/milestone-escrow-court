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
5. `reclaim_expired(id)` - no delivery by the deadline, client reclaims.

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
- If evidence is unreachable, adjudication fails and funds stay locked
  for retry - they are never released on a failed verdict.

## Deployment (Studionet, chain 61999)
- Contract: `0xa03713adF85B2773847367183B15B700a561168C`
- Deploy tx: `0xc379a917e5100b877be485fdd5cdf2d95834aa4cf148223d287faedc37ec5a8a`
- Explorer: https://explorer-studio.genlayer.com/tx/0xc379a917e5100b877be485fdd5cdf2d95834aa4cf148223d287faedc37ec5a8a
- Demo milestone #0: create `0x694c800e8f975e18f34857274d3757501fbd9f0e296ab5317b2ccb40b4acd969`,
  delivery `0xdc0cf298f00866b9ffaa09f6f9ddb0b514e619e70a29c945f9fadfecd6a23712`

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

Demo adjudication tx: `0x8c69fe701ef7c9ab7538fb5df087e63596143cb3833c7f5ad60350c74034281a` - jury verdict 10000 bps, 1 GEN paid to freelancer, milestone settled.
