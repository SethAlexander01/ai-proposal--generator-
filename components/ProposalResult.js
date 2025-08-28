export default function ProposalResult({ proposal }) {
  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3 className="font-bold mb-2">Generated Proposal</h3>
      <p>{proposal.text}</p>
    </div>
  );
}
