// End-to-end demo on studionet: client=agent wallet, freelancer=contributor wallet.
const fs = require('fs');
const { createClient, createAccount, chains } = require('../../node_modules/genlayer-js');
const CONTRACT = process.env.CONTRACT || '0x41Ab8aC6eB20d6E8AbcF74B78B83Bc3410279455';

async function write(client, functionName, args, value = 0n) {
  const est = await client.estimateTransactionFeesForWrite({ address: CONTRACT, functionName, args, value });
  const hash = await client.writeContract({
    address: CONTRACT, functionName, args, value,
    fees: { distribution: est.distribution, feeValue: est.feeValue,
            ...(est.messageAllocations ? { messageAllocations: est.messageAllocations } : {}) },
  });
  console.log(functionName, 'TX', hash);
  const r = await client.waitForTransactionReceipt({ hash, status: 'ACCEPTED', retries: 90, interval: 5000 });
  console.log(functionName, 'STATUS', r.status, 'RESULT', r.result_name || r.tx_execution_result_name || '');
  return hash;
}

(async () => {
  const clientAcct = createAccount(JSON.parse(fs.readFileSync('/home/hatch/workspace/genlayer/agent-wallet.json', 'utf8')).privateKey);
  const freelancerAcct = createAccount(JSON.parse(fs.readFileSync('/home/hatch/workspace/genlayer/builder-milestone-escrow/demo-wallet.json', 'utf8')).privateKey);
  const client = createClient({ chain: chains.studionet, account: clientAcct });
  const freelancer = createClient({ chain: chains.studionet, account: freelancerAcct });
  console.log('CLIENT', clientAcct.address, 'FREELANCER', freelancerAcct.address);
  console.log('FREELANCER_BALANCE_BEFORE', (await freelancer.getBalance({ address: freelancerAcct.address })).toString());
  const id = Number(await client.readContract({ address: CONTRACT, functionName: 'get_count', args: [] }));
  await write(client, 'create_milestone', [
    freelancerAcct.address,
    'GenLayer contract patterns guide',
    'Deliver a public guide page explaining Intelligent Contract patterns including a factory pattern that deploys child contracts, passing web content to an LLM, and reading from another contract.',
    30,
  ], 1000000000000000000n);
  console.log('MILESTONE_ID', id);
  await write(freelancer, 'submit_delivery', [
    id,
    'https://docs.genlayer.com/developers/intelligent-contracts/examples/snippets',
    'Delivered the public guide page covering the factory pattern, web content to LLM, and reading from another contract, as specified in the criteria.',
  ]);
  await write(client, 'adjudicate', [id]);
  const record = await client.readContract({ address: CONTRACT, functionName: 'get_milestone', args: [id] });
  console.log('RECORD', JSON.stringify(record, (k, v) => typeof v === 'bigint' ? v.toString() : v));
  console.log('FREELANCER_BALANCE_AFTER', (await freelancer.getBalance({ address: freelancerAcct.address })).toString());
})().catch(e => { console.error('DEMO_ERROR', String(e).slice(0, 600)); process.exit(1); });
