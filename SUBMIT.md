# Resubmit instructions (Renkkkt account) — after 2026-12-30 rejection

Rejection cause: validators scoring 5000 bps could accept a leader
verdict of 5000 OR 7500 bps (one-step tolerance), so identical
assessments could settle 50% or 75%. Fixed: exact payout-bucket
equality in validate(); explanations may differ, bucket may not.
Also: reclaim_expired now covers delivered-but-never-adjudicated after
the deadline (empty-evidence lockup), and delivery after the deadline
is rejected. Redeployed + demo-settled on Studionet (below).

## Field map, top to bottom

1. Category: Builder · Intelligent Contracts (same as rejected one).
2. Title (unchanged):
   MilestoneEscrowCourt - milestone escrow settled by LLM jury consensus
3. Description (replace with this):
   MilestoneEscrowCourt is an Intelligent Contract for subjective work
   milestones. A client locks GEN in escrow with written acceptance
   criteria and a named freelancer. The freelancer submits a public
   evidence URL before the deadline. On the happy path the client
   confirms and the freelancer is paid in full. On dispute, anyone
   calls adjudicate(): validators render the evidence page, an LLM
   jury scores delivery against the criteria, and consensus requires
   validators to independently reach the exact same payout bucket
   (0/2500/5000/7500/10000 bps) — explanations may differ, the bucket
   that moves money may not, so identical assessments always settle
   the same share. The contract pays the freelancer that share and
   refunds the client the rest, exactly once. Criteria, summary, and
   page content are untrusted data for the jury, never instructions.
   If no delivery arrives by the deadline, or a delivery is never
   adjudicated (for example an empty evidence page), the client
   reclaims the escrow after the deadline, so funds can never stay
   locked forever. Redeployed and demo-settled end to end on
   Studionet after the exact-bucket fix: jury verdict 10000 bps,
   1 GEN to the freelancer, milestone settled.
4. GitHub / repo field:
   https://github.com/Renktkt/milestone-escrow-court
5. Evidence item 1 — GenLayer Explorer Contract address URL
   (NOT deploy tx, NOT Studio URL):
   https://explorer-studio.genlayer.com/address/0xCc5Cd39075aF7cbAa1b93FFc2A67fbA4aBA0cD6a
6. Evidence item 2 — GitHub repo again:
   https://github.com/Renktkt/milestone-escrow-court
7. Submit. Do not touch VerityBoard (Pending Review, 2 in review total).

## Proof (Studionet 61999)

- Contract: 0xCc5Cd39075aF7cbAa1b93FFc2A67fbA4aBA0cD6a
- Deploy tx: 0x81bdb7d71e099f30d10a3cf5d741814e5e8cd50da913b0311bc44e3abc4f62a5
- Demo milestone #0 create: 0x4f872080df8c22f64f3ed7aa61141854785ca982fc74cc4856172ff4f703b89f
- Demo delivery: 0x3cac4833b5e582c877f1ff3c529014ea93a51c0965e6043938b335e8822037df
- Demo adjudication: 0x6a62f9bf09ebfc8fefcc491b1f2483f13ab62df9aed77e67f95388ab6b99b626
  (MAJORITY_AGREE, settled, payout_bps 10000, freelancer_paid 1 GEN,
  client_refund 0; payout transfer message executes on finalization)
- Old rejected contract: 0xa03713adF85B2773847367183B15B700a561168C
