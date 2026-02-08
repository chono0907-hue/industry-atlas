"use client";

import CytoscapeComponent from "react-cytoscapejs";

type GraphData = {
  nodes: { id: string; label: string; type: "Industry" | "Company" }[];
  edges: { source: string; target: string; type: string }[];
};

export default function IndustryGraph({ data }: { data: GraphData }) {
  const elements = [
    ...data.nodes.map((n) => ({
      data: { id: n.id, label: n.label },
      classes: n.type,
    })),
    ...data.edges.map((e) => ({
      data: { source: e.source, target: e.target, label: e.type },
    })),
  ];

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <CytoscapeComponent
        elements={elements}
        style={{ width: "100%", height: "100%" }}
        layout={{ name: "cose", animate: true }}
        stylesheet={[
          { selector: "node", style: { label: "data(label)", "font-size": 10 } },
          { selector: ".Industry", style: { "background-color": "#3b82f6" } },
          {
            selector: ".Company",
            style: {
              "background-color": "#ffffff",
              "border-width": 1,
              "border-color": "#111827",
            },
          },
          {
            selector: "edge",
            style: {
              "curve-style": "bezier",
              "target-arrow-shape": "triangle",
              label: "data(label)",
              "font-size": 8,
            },
          },
        ]}
      />
    </div>
  );
}
