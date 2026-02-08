import IndustryGraph from "../components/IndustryGraph";

export default function Page() {
  const data = {
    nodes: [
      { id: "tech", label: "Technology", type: "Industry" },
      { id: "finance", label: "Finance", type: "Industry" },
      { id: "ai", label: "Artificial Intelligence", type: "Industry" },
      { id: "nvidia", label: "NVIDIA", type: "Company" },
      { id: "google", label: "Google", type: "Company" },
    ],
    edges: [
      { source: "ai", target: "tech", type: "SUB_INDUSTRY_OF" },
      { source: "nvidia", target: "ai", type: "BELONGS_TO" },
      { source: "google", target: "tech", type: "BELONGS_TO" },
      { source: "tech", target: "finance", type: "RELATED" },
    ],
  };

  return <IndustryGraph data={data} />;
}
