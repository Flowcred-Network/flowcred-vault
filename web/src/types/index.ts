export interface Resource {
  id: string;
  title: string;
  price: string;
  resourceType: string;
  publisherName?: string;
  walletAddress: string;
  verificationStatus: "verified" | "pending" | "rejected" | string;
  onchainStatus: "registered" | "pending" | "failed" | "none" | string;
  listed: boolean;
  accessUrl: string;
}

export const DEMO_RESOURCES: Resource[] = [
  {
    id: "demo-1",
    title: "GPT-4 Prompt Engineering Masterpack",
    price: "2.50",
    resourceType: "file",
    publisherName: "Alice Chen",
    walletAddress: "GDAL5CGX7PU56PS2GJW65JNZSN7VLWI6R7H7E3G2HVS5R6XQQI2NJX34",
    verificationStatus: "verified",
    onchainStatus: "registered",
    listed: true,
    accessUrl: "https://flowcred-hyr3.onrender.com/resources/demo-1",
  },
  {
    id: "demo-2",
    title: "Stellar DeFi Analytics Dataset — Q1 2026",
    price: "5.00",
    resourceType: "file",
    publisherName: "DataLabs",
    walletAddress: "GB6LGS25KHXAHK4BTSZNE3SSSF4ZXZF5XZXF5XZXF5XZXF5XZXF5XZXF",
    verificationStatus: "verified",
    onchainStatus: "registered",
    listed: true,
    accessUrl: "https://flowcred-hyr3.onrender.com/resources/demo-2",
  },
  {
    id: "demo-3",
    title: "Fine-tuned Sentiment Model (Stellar Ecosystem)",
    price: "10.00",
    resourceType: "file",
    publisherName: "ML Commons",
    walletAddress: "GDNNUI6NQZKPF5XTGSKJSQLQ7AUJQJUDW4FXHV4PJRZLKEXAMPLEADDR1",
    verificationStatus: "verified",
    onchainStatus: "registered",
    listed: true,
    accessUrl: "https://flowcred-hyr3.onrender.com/resources/demo-3",
  },
  {
    id: "demo-4",
    title: "Web3 Smart Contract Audit Checklist",
    price: "1.00",
    resourceType: "link",
    publisherName: "SecureChain",
    walletAddress: "GDNNUI6NQZKPF5XTGSKJSQLQ7AUJQJUDW4FXHV4PJRZLKEXAMPLEADDR2",
    verificationStatus: "verified",
    onchainStatus: "registered",
    listed: true,
    accessUrl: "https://flowcred-hyr3.onrender.com/resources/demo-4",
  },
  {
    id: "demo-5",
    title: "AI Agent Workflow Templates (MCP)",
    price: "3.00",
    resourceType: "file",
    publisherName: "AgentForge",
    walletAddress: "GDNNUI6NQZKPF5XTGSKJSQLQ7AUJQJUDW4FXHV4PJRZLKEXAMPLEADDR3",
    verificationStatus: "verified",
    onchainStatus: "registered",
    listed: true,
    accessUrl: "https://flowcred-hyr3.onrender.com/resources/demo-5",
  },
  {
    id: "demo-6",
    title: "Soroban Contract Boilerplate Collection",
    price: "0.50",
    resourceType: "file",
    publisherName: "StellarDev",
    walletAddress: "GDNNUI6NQZKPF5XTGSKJSQLQ7AUJQJUDW4FXHV4PJRZLKEXAMPLEADDR4",
    verificationStatus: "verified",
    onchainStatus: "registered",
    listed: true,
    accessUrl: "https://flowcred-hyr3.onrender.com/resources/demo-6",
  },
];
