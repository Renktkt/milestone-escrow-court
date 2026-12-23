# Submit instructions (Renkkkt account, ~2 minutes)

1. Open https://portal.genlayer.foundation and sign in with the Renkkkt wallet.
2. Go to Builder track -> Submit contribution (complete Builder Journey
   steps first if the Portal asks; link GitHub Renktkt when prompted).
3. Category: Builder / Intelligent Contract / Project.
4. Title:
   MilestoneEscrowCourt - milestone escrow settled by LLM jury consensus
5. Description (copy-paste):
   MilestoneEscrowCourt is an Intelligent Contract for subjective work
   milestones. A client locks GEN in escrow with written acceptance
   criteria and a named freelancer. The freelancer submits a public
   evidence URL. On the happy path the client confirms and the freelancer
   is paid in full. On dispute, anyone calls adjudicate(): validators
   render the evidence page, an LLM jury scores delivery against the
   criteria, and consensus agrees on the payout bucket
   (0/2500/5000/7500/10000 bps, one-step tolerance). The contract pays
   the freelancer that share and refunds the client the rest, exactly
   once. Criteria, summary, and page content are untrusted data for the
   jury, never instructions. If no delivery arrives by the deadline the
   client reclaims the escrow. Deployed and demo-settled end to end on
   Studionet: jury verdict 10000 bps, 1 GEN paid to the freelancer.
6. Links:
   - Repo: https://github.com/Renktkt/milestone-escrow-court
   - Contract: 0xa03713adF85B2773847367183B15B700a561168C (Studionet 61999)
   - Deploy tx: https://explorer-studio.genlayer.com/tx/0xc379a917e5100b877be485fdd5cdf2d95834aa4cf148223d287faedc37ec5a8a
   - Demo adjudication tx: https://explorer-studio.genlayer.com/tx/0x8c69fe701ef7c9ab7538fb5df087e63596143cb3833c7f5ad60350c74034281a
7. Submit. Steward review decides Builder Points; BP converts to GLP
   weekly after Builder Journey completion.

Note: agent wallet had 0 GEN on Clarke/Bradbury testnet (faucet needs
GitHub + ETH balance check), so deployment proof is Studionet. If a
steward asks for Clarke deployment, claim faucet GEN to the agent wallet
0x5E558BD7778d2A66EAAE8f13892D52Cf59EEC21C and rerun:
CHAIN=testnetClarke node deploy/deploy.js
