import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2630 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDeviceUnit = defineObject({
  apiName: "DeviceUnit",
  displayName: "Device Unit",
  pluralDisplayName: "Device Units",
  description: "A single smartphone or handset unit entering the final-assembly line, tracked from intake through end-of-line screening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serialNumber: str(),
    modelCode: str(),
    intakeTimestamp: ts(),
    assemblyStage: str(),
    defectCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRadioApprovalEvidence = defineObject({
  apiName: "RadioApprovalEvidence",
  displayName: "Radio Type-Approval Evidence",
  pluralDisplayName: "Radio Type-Approval Evidences",
  description: "A jurisdiction-specific radio-type-approval evidence package (Giteki, RED, FCC) attached to a device unit for conformity verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    approvalNumber: str(),
    evidenceUrl: str(),
    verificationTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisplayBondingPress = defineObject({
  apiName: "DisplayBondingPress",
  displayName: "Display Bonding Press",
  pluralDisplayName: "Display Bonding Presses",
  description: "A robot-controlled OCA lamination press cell used for display-module optical bonding, monitored via real-time physics simulation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellIdentifier: str(),
    pressForceN: dbl(),
    laminationTempC: dbl(),
    cycleTimeMs: int(),
    isCalibrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEndOfLineScreening = defineObject({
  apiName: "EndOfLineScreening",
  displayName: "End-of-Line Screening",
  pluralDisplayName: "End-of-Line Screenings",
  description: "A quality screening pass performed on a device unit at end of line, recording defect classifications and pass/fail outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningTimestamp: ts(),
    defectCategory: str(),
    screeningResult: str(),
    operatorId: str(),
    reworkCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRadioConformityCertificate = defineObject({
  apiName: "RadioConformityCertificate",
  displayName: "Radio Conformity Certificate",
  pluralDisplayName: "Radio Conformity Certificates",
  description: "A finalized radio-conformity certificate issued for a device unit after all evidence checks and screening have passed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuanceTimestamp: ts(),
    issuingAuthority: str(),
    validityPeriodDays: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsSimulationRun = defineObject({
  apiName: "PhysicsSimulationRun",
  displayName: "Physics Simulation Run",
  pluralDisplayName: "Physics Simulation Runs",
  description: "A time-stepped physics simulation of the display-module OCA lamination press, used to verify bonding-cell parameters before production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    simulationTimestamp: ts(),
    totalSteps: int(),
    peakBondingForceN: dbl(),
    convergenceError: dbl(),
    isConverged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeviceUnitHasEvidence = defineLink({
  apiName: "deviceUnitHasEvidence",
  one: {
    object: objDeviceUnit,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRadioApprovalEvidence,
    metadata: {
      apiName: "deviceUnit",
      displayName: "deviceUnit",
      pluralDisplayName: "deviceUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeviceUnitScreenedAt = defineLink({
  apiName: "deviceUnitScreenedAt",
  one: {
    object: objDeviceUnit,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEndOfLineScreening,
    metadata: {
      apiName: "deviceUnit",
      displayName: "deviceUnit",
      pluralDisplayName: "deviceUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeviceUnitCertifiedBy = defineLink({
  apiName: "deviceUnitCertifiedBy",
  one: {
    object: objDeviceUnit,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRadioConformityCertificate,
    metadata: {
      apiName: "deviceUnit",
      displayName: "deviceUnit",
      pluralDisplayName: "deviceUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisplayBondingPressSimulatedBy = defineLink({
  apiName: "displayBondingPressSimulatedBy",
  one: {
    object: objDisplayBondingPress,
    metadata: {
      apiName: "simulationRuns",
      displayName: "simulationRuns",
      pluralDisplayName: "simulationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicsSimulationRun,
    metadata: {
      apiName: "displayBondingPress",
      displayName: "displayBondingPress",
      pluralDisplayName: "displayBondingPress",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRadioApprovalEvidenceVerifiedBy = defineLink({
  apiName: "radioApprovalEvidenceVerifiedBy",
  one: {
    object: objRadioApprovalEvidence,
    metadata: {
      apiName: "supportingCertificates",
      displayName: "supportingCertificates",
      pluralDisplayName: "supportingCertificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRadioConformityCertificate,
    metadata: {
      apiName: "radioApprovalEvidence",
      displayName: "radioApprovalEvidence",
      pluralDisplayName: "radioApprovalEvidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDeviceUnit = defineCreateObjectAction({
  objectType: objDeviceUnit,
  apiName: "register-device-unit",
  displayName: "Register Device Unit",
  description: "Register a new smartphone or handset unit at the assembly line intake, assigning a serial number and setting the initial assembly stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serialNumber: reqStr(),
    modelCode: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRadioEvidence = defineCreateObjectAction({
  objectType: objRadioApprovalEvidence,
  apiName: "verify-radio-evidence",
  displayName: "Verify Radio Evidence",
  description: "Verify a jurisdiction-specific radio-type-approval evidence checklist (Giteki, RED, or FCC) and mark the evidence as verified or flagged for review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    approvalNumber: reqStr(),
    evidenceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunBondingSimulation = defineCreateObjectAction({
  objectType: objPhysicsSimulationRun,
  apiName: "run-bonding-simulation",
  displayName: "Run Bonding Simulation",
  description: "Initiate a time-stepped physics simulation of the OCA lamination press for a display-bonding-cell, recording convergence and peak force metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    simulationTimestamp: reqTs(),
    totalSteps: reqInt(),
    peakBondingForceN: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformEndOfLineScreening = defineCreateObjectAction({
  objectType: objEndOfLineScreening,
  apiName: "perform-end-of-line-screening",
  displayName: "Perform End-of-Line Screening",
  description: "Execute an end-of-line quality screening pass on a device unit, recording defect categories and determining pass, fail, or rework outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningTimestamp: reqTs(),
    defectCategory: reqStr(),
    screeningResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueConformityCertificate = defineCreateObjectAction({
  objectType: objRadioConformityCertificate,
  apiName: "issue-conformity-certificate",
  displayName: "Issue Conformity Certificate",
  description: "Issue a radio-conformity certificate for a device unit after all evidence checks and end-of-line screening have been completed successfully.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuanceTimestamp: reqTs(),
    issuingAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateBondingPress = defineCreateObjectAction({
  objectType: objDisplayBondingPress,
  apiName: "calibrate-bonding-press",
  displayName: "Calibrate Bonding Press",
  description: "Run calibration verification on a robot display-bonding-cell press, updating calibration status and recording force and temperature parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellIdentifier: reqStr(),
    pressForceN: reqDbl(),
    laminationTempC: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
