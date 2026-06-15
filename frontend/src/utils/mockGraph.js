// frontend/src/utils/mockGraph.js

export function generateMockGraphData(tx) {
  // Extract details from the transaction
  const senderId = tx.account_id || `ACC-${Math.floor(Math.random() * 90000) + 10000}`;
  const receiverId = tx.merchant ? `MERCH-${tx.merchant}` : `ACC-${Math.floor(Math.random() * 90000) + 10000}`;
  
  const nodes = [];
  const links = [];

  // Central Nodes
  nodes.push({ id: senderId, name: 'Sender (Victim)', riskScore: 0.1, val: 5 });
  nodes.push({ id: receiverId, name: 'Receiver (Suspected Mule)', riskScore: 0.95, val: 5 });
  
  // The primary flagged transaction
  links.push({ source: senderId, target: receiverId, name: `$${parseFloat(tx.amount).toLocaleString()}`, color: '#ef4444' });

  // Generate 1-hop Fan-Out (Mule forwarding money)
  for (let i = 1; i <= 3; i++) {
    const hopNodeId = `ACC-MULE-${i}`;
    nodes.push({ 
      id: hopNodeId, 
      name: `Connected Account ${i}`, 
      riskScore: Math.random() * 0.4 + 0.5, // 0.5 to 0.9
      val: 3 
    });
    
    // Receiver forwards money to these accounts
    links.push({ 
      source: receiverId, 
      target: hopNodeId, 
      name: `$${Math.floor(tx.amount / (3 + Math.random() * 2))}`,
      color: '#f59e0b' 
    });

    // 2-hop flow (Money exiting)
    if (Math.random() > 0.5) {
      const exitNodeId = `EXIT-${i}`;
      nodes.push({
        id: exitNodeId,
        name: i === 1 ? 'Crypto Exchange' : 'ATM Withdrawal',
        riskScore: 0.99,
        val: 4
      });
      links.push({
        source: hopNodeId,
        target: exitNodeId,
        name: 'Withdrawal',
        color: '#ef4444'
      });
    }
  }

  // Generate some normal baseline history for sender
  for (let i = 1; i <= 2; i++) {
    const historyId = `MERCH-SAFE-${i}`;
    nodes.push({
      id: historyId,
      name: `Normal Merchant ${i}`,
      riskScore: 0.05,
      val: 2
    });
    links.push({
      source: senderId,
      target: historyId,
      name: 'Past Txn',
      color: '#10b981'
    });
  }

  return { nodes, links };
}
