export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2630" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-263-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.commsdevicemanufacture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2630" as const;
export const ONTOLOGY_DISPLAY_NAME = "Communication Equipment Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2630 communication-equipment manufacturing covering device-unit intake, radio-type-approval evidence verification, end-of-line quality screening, robot display-bonding-press ve" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/comms-device-manufacture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeviceUnit": "entityId",
  "RadioApprovalEvidence": "entityId",
  "DisplayBondingPress": "entityId",
  "EndOfLineScreening": "entityId",
  "RadioConformityCertificate": "entityId",
  "PhysicsSimulationRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-device-unit": {
    "objectType": "DeviceUnit",
    "primaryKey": "entityId"
  },
  "verify-radio-evidence": {
    "objectType": "RadioApprovalEvidence",
    "primaryKey": "entityId"
  },
  "run-bonding-simulation": {
    "objectType": "PhysicsSimulationRun",
    "primaryKey": "entityId"
  },
  "perform-end-of-line-screening": {
    "objectType": "EndOfLineScreening",
    "primaryKey": "entityId"
  },
  "issue-conformity-certificate": {
    "objectType": "RadioConformityCertificate",
    "primaryKey": "entityId"
  },
  "calibrate-bonding-press": {
    "objectType": "DisplayBondingPress",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
