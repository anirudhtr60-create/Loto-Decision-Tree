import type { LotoMode } from "../types/loto";

export const lotoModes: Record<string, LotoMode> = {
  mode0: {
    id: "mode0",
    label: "Mode 0",
    shortDescription: "Normal Operation",
    color: "text-green-700 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-950",
    borderColor: "border-green-400 dark:border-green-600",
    badgeColor: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    icon: "CheckCircle",
    description:
      "Machine in normal operation using Panel / HMI. Zero access is required — all machine safeguarding must be in place and in good condition.",
    requirements: [
      "Machine safeguarding must be in place and in good condition",
      "Ensure ZERO ACCESS to hazard zones",
      "All safety devices must be functional",
      "Operator works from HMI / Control Panel only",
    ],
    examples: [
      "Routine, repetitive, and integral operations (as mentioned in user manual)",
      "Cleaning, inspection, or lubrication (bottle jam clearing, alignment, measurement)",
      "Normal production tasks without bypassing any safety devices or disassembly",
    ],
  },
  mode1: {
    id: "mode1",
    label: "Mode 1",
    shortDescription: "Work Through Interlocked Guard",
    color: "text-blue-700 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-950",
    borderColor: "border-blue-400 dark:border-blue-600",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    icon: "Shield",
    description:
      "Stop the machine and work THROUGH the interlocked guard. Requires task risk assessment with acceptable residual risk.",
    requirements: [
      "Perform task risk assessment — residual risk must be acceptable",
      "Stop the machine before working",
      "Work only through the interlocked guard",
      "Reliable control to prevent restart: Interlocking guard (ISO Performance Level PL) with PLd or PLe, ANSI Category 3 or 4",
      "Individual control for everyone who enters the danger zone",
    ],
    examples: [
      "Operator works through the interlocked guard without fully entering the hazard zone",
      "Tasks that can be accomplished while keeping the guard door closed or partially open via interlocked access",
    ],
  },
  mode2: {
    id: "mode2",
    label: "Mode 2",
    shortDescription: "Lock to Prevent Restart",
    color: "text-yellow-700 dark:text-yellow-500",
    bgColor: "bg-yellow-50 dark:bg-yellow-950",
    borderColor: "border-yellow-400 dark:border-yellow-600",
    badgeColor: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    icon: "Lock",
    description:
      "Stop the machine and apply LOCK to PREVENT RESTART. Requires task risk assessment with acceptable residual risk.",
    requirements: [
      "Perform task risk assessment — residual risk must be acceptable",
      "Stop the machine before entry",
      "Apply a LOCK to prevent restart",
      "Reliable & Exclusive* Control to prevent restart:",
      "Interlocking guard (ISO Performance Level PL) with PLd or PLe, ANSI Category 3 or 4",
      "AND Tag & padlock applied to Mechanical control on door (physical guard locking)",
      "OR Trap Key or Fortress Key System",
      "*Individual control for everyone who enters the danger zone",
    ],
    examples: [
      "Full body access through an interlocked guard with lock applied",
      "Tasks requiring entry into the machine guarded zone with full restart prevention",
    ],
    warningNote:
      "Note: Individual control required — every person entering the danger zone must apply their own lock.",
  },
  mode3: {
    id: "mode3",
    label: "Mode 3",
    shortDescription: "Full LOTO",
    color: "text-orange-700 dark:text-orange-400",
    bgColor: "bg-orange-50 dark:bg-orange-950",
    borderColor: "border-orange-400 dark:border-orange-600",
    badgeColor: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    icon: "AlertTriangle",
    description:
      "Stop the machine and apply FULL LOTO to perform the task. Required when the task involves disassembly or touching energized parts.",
    requirements: [
      "STOP THE MACHINE completely",
      "Apply FULL LOTO (Lockout/Tagout) procedures",
      "De-energize all energy sources",
      "Verify zero energy state before beginning work",
      "If there is no confirmation of category 3 or 4, Full LOTO must be applied",
    ],
    examples: [
      "Tasks involving disassembly of machine components",
      "Touching or working on energized parts directly",
      "Installation of driving parts, motion parts, or parts containing hazardous energy",
      "Anything not clearly defined as minor servicing by the OEM",
    ],
    warningNote:
      "If there is no confirmation of Mode 3 or 4 classification, Full LOTO must be applied as default.",
  },
  mode4: {
    id: "mode4",
    label: "Mode 4",
    shortDescription: "Permit to Work",
    color: "text-red-700 dark:text-red-400",
    bgColor: "bg-red-50 dark:bg-red-950",
    borderColor: "border-red-500 dark:border-red-600",
    badgeColor: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    icon: "FileWarning",
    description:
      "Manage the task with a PERMIT TO WORK. Required when equipment must remain energized and residual risk is not acceptable for a routine SOP task, or when working inside a safety guard to observe, diagnose, or troubleshoot.",
    requirements: [
      "Perform task risk assessment (SME must conduct this)",
      "Risk assessment must be documented and signed off",
      "PERMIT TO WORK must be issued and active",
      "Task is non-routine or residual risk could not be reduced to acceptable level",
      "In few cases: working inside safety guard to observe, diagnose, troubleshoot, or find abnormal condition or cause",
    ],
    examples: [
      "Non-routine tasks requiring equipment to be energized while working in or around hazard zones",
      "Tasks where residual risk is not acceptable after risk assessment",
      "Troubleshooting or diagnosis that cannot be done with the machine de-energized",
      "Working inside safety guard to find abnormal conditions",
    ],
    warningNote:
      "MODE 4 Permit to Work required. SME must perform and validate the risk assessment.",
  },
  mode3_routine: {
    id: "mode3",
    label: "Mode 3 (Routine SOP)",
    shortDescription: "Full LOTO with Specific SOP",
    color: "text-orange-700 dark:text-orange-400",
    bgColor: "bg-orange-50 dark:bg-orange-950",
    borderColor: "border-orange-400 dark:border-orange-600",
    badgeColor: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    icon: "ClipboardList",
    description:
      "Manage the task with a SPECIFIC SOP — operator must be trained on this SOP. Any changes to the SOP must be re-validated by SME again on risk assessment.",
    requirements: [
      "STOP THE MACHINE completely",
      "Apply FULL LOTO (Lockout/Tagout) procedures",
      "Use the specific documented SOP for this task",
      "Operator MUST be trained and certified on this SOP",
      "Routine tasks that require a jog mode — steps must be clearly written in SOP",
      "Any changes to SOP must be re-validated by SME on risk assessment",
    ],
    examples: [
      "Routine tasks which require a jog mode with steps clearly written in SOP",
      "Tasks as stated in user manual of OEM",
      "Recurring maintenance tasks with an established and reviewed SOP",
    ],
    warningNote:
      "*Any changes to SOP must be re-validated by SME again on risk assessment*",
  },
};
