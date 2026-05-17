import fs from "node:fs";

const proof = JSON.parse(fs.readFileSync(new URL("./agency-workflow.json", import.meta.url), "utf8"));

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const text = JSON.stringify(proof).toLowerCase();
const stages = new Set((proof.pipeline || []).map((stage) => stage.stage));

assert(proof.buyer_context?.contact === "Yusuf.maged2006@gmail.com", "must preserve buyer contact");
assert(proof.first_paid_milestone?.amount >= 500, "must include a meaningful paid pilot");
assert(stages.has("intake"), "missing intake stage");
assert(stages.has("qualification"), "missing qualification stage");
assert(stages.has("package_selection"), "missing package selection stage");
assert(stages.has("milestone_design"), "missing milestone design stage");
assert(stages.has("agent_execution"), "missing agent execution stage");
assert(proof.qa_fixture?.expected_package === "AI receptionist", "fixture must resolve to AI receptionist package");
assert((proof.qa_fixture?.expected_acceptance_criteria || []).length >= 5, "needs concrete acceptance criteria");
assert(proof.n8n_build_skeleton?.trigger, "needs n8n skeleton trigger");
assert((proof.risk_controls || []).some((item) => /credentials/i.test(item)), "needs credential risk guardrail");
assert(!/sk_live_|rk_live_|whsec_|password|secret/.test(text), "proof must not contain secrets");

console.log(JSON.stringify({
  status: "PASS",
  checkedAt: new Date().toISOString(),
  buyerContact: proof.buyer_context.contact,
  paidMilestone: proof.first_paid_milestone,
  stageCount: proof.pipeline.length,
  qaPackage: proof.qa_fixture.expected_package,
  goalComplete: false
}, null, 2));
