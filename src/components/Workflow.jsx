import workflowImage from "../assets/workflow.png";

export default function Workflow() {
  return (
    <section id="workflow" className="glass-section px-6 py-16 md:px-20 md:py-24">
      <h2 className="mb-8 text-3xl font-bold text-white">Workflow Overview</h2>
      <p className="mb-12 max-w-2xl text-gray-300">
        Visual, transparent, and intuitive workflow orchestration that empowers any team.
      </p>

      <img
        src={workflowImage}
        alt="Workflow Diagram"
        className="glass-surface w-full p-3"
      />
    </section>
  );
}
