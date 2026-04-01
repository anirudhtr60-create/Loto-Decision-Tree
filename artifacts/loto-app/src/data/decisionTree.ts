import type { DecisionNode, DecisionResult } from "../types/loto";

export type TreeNode = DecisionNode | DecisionResult;

export const decisionTree: Record<string, TreeNode> = {
  q1: {
    id: "q1",
    question: "Does the task require the equipment to be energized while working in or around equipment hazard zones?",
    subtext: "i.e. Does any part of the work require the machine to be powered/running while you are in the vicinity of hazard zones?",
    yesNext: "q2_energized",
    noNext: "q3_disassembly",
  } as DecisionNode,

  q2_energized: {
    id: "q2_energized",
    question: "Perform task risk assessment. Risk assessment should be performed by SME. Is residual risk acceptable?",
    subtext: "A Subject Matter Expert (SME) must evaluate whether the remaining risk after controls is acceptable.",
    yesNext: "q2b_routine",
    noNext: "result_mode4_ptw",
  } as DecisionNode,

  q2b_routine: {
    id: "q2b_routine",
    question: "Is it a routine task?",
    subtext: "Routine tasks are repetitive tasks with clearly documented steps in an SOP. Non-routine tasks are uncommon or first-time tasks.",
    yesNext: "result_mode3_routine_sop",
    noNext: "result_mode4_ptw",
  } as DecisionNode,

  q3_disassembly: {
    id: "q3_disassembly",
    question: "Does the task include DISASSEMBLY or TOUCHING the ENERGIZED PART?",
    subtext: "i.e. Disassembling & installation of driving parts/motion parts or parts containing hazardous energy (anything not clearly defined as minor servicing by the OEM)",
    yesNext: "result_mode3_full_loto",
    noNext: "q4_full_body",
  } as DecisionNode,

  q4_full_body: {
    id: "q4_full_body",
    question: "Does the task require FULL BODY ACCESS (work inside INTERLOCKED GUARD)?",
    subtext: "Would your entire body need to enter the guarded zone to perform the task?",
    yesNext: "q4b_risk_acceptable",
    noNext: "q5_work_through",
  } as DecisionNode,

  q4b_risk_acceptable: {
    id: "q4b_risk_acceptable",
    question: "Perform task risk assessment. Is residual risk acceptable?",
    subtext: "Evaluate whether the risk after applying controls (lock-out) is at an acceptable level.",
    yesNext: "result_mode2_lock",
    noNext: "result_mode2_lock",
  } as DecisionNode,

  q5_work_through: {
    id: "q5_work_through",
    question: "Does the operator work THROUGH the INTERLOCKED GUARD?",
    subtext: "Would you reach through or work through the interlocked guard opening without fully entering the guarded zone?",
    yesNext: "q5b_risk_acceptable",
    noNext: "result_mode0_normal",
  } as DecisionNode,

  q5b_risk_acceptable: {
    id: "q5b_risk_acceptable",
    question: "Perform task risk assessment. Is residual risk acceptable?",
    subtext: "Evaluate whether the risk of working through the guard is at an acceptable level.",
    yesNext: "result_mode1_through_guard",
    noNext: "result_mode1_through_guard",
  } as DecisionNode,

  result_mode4_ptw: {
    mode: "mode4",
    requiresRiskAssessment: true,
    additionalInfo: "The task cannot be performed without a formal Permit to Work. A Subject Matter Expert must perform the risk assessment and residual risk must be accepted through the PTW process.",
  } as DecisionResult,

  result_mode3_routine_sop: {
    mode: "mode3",
    requiresRiskAssessment: true,
    additionalInfo: "Manage the task with a SPECIFIC SOP. The operator must be trained on this SOP. Any changes to the SOP must be re-validated by SME again on risk assessment. This is for routine tasks requiring jog mode with steps clearly written in the SOP (practice as stated in user manual of OEM).",
  } as DecisionResult,

  result_mode3_full_loto: {
    mode: "mode3",
    requiresRiskAssessment: false,
    additionalInfo: "STOP THE MACHINE and apply FULL LOTO to perform the task. If there is no confirmation of category 3 or 4, Full LOTO must be applied.",
  } as DecisionResult,

  result_mode2_lock: {
    mode: "mode2",
    requiresRiskAssessment: true,
    additionalInfo: "STOP THE MACHINE and apply LOCK to PREVENT RESTART. Reliable & Exclusive Control required: Interlocking guard (ISO PLd or PLe, ANSI Category 3 or 4) AND Tag & padlock on mechanical door control OR Fortress/Trap Key System. Individual control for everyone entering the danger zone.",
  } as DecisionResult,

  result_mode1_through_guard: {
    mode: "mode1",
    requiresRiskAssessment: true,
    additionalInfo: "STOP THE MACHINE and work THROUGH the INTERLOCKED GUARD. Reliable Control required: Interlocking guard (ISO Performance Level PL) with PLd or PLe, ANSI Category 3 or 4.",
  } as DecisionResult,

  result_mode0_normal: {
    mode: "mode0",
    requiresRiskAssessment: false,
    additionalInfo: "Machine in operation using Panel (HMI). Ensure ZERO ACCESS — machine safeguarding must be in place and in a good condition. Tasks in normal operation without bypassing any safety devices and disassembly.",
  } as DecisionResult,
};

export function isDecisionResult(node: TreeNode): node is DecisionResult {
  return "mode" in node;
}

export const startNodeId = "q1";
