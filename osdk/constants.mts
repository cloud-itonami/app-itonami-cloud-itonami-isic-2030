export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2030" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-203-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.manmadefibreplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2030" as const;
export const ONTOLOGY_DISPLAY_NAME = "Man-Made Fibre Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous coordination of man-made-fibre manufacturing operations including production-batch logging, maintenance scheduling, safety-concern flagging, and outbound shipment coordination" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/man-made-fibre-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "SpinningLine": "entityId",
  "MaintenanceSchedule": "entityId",
  "SafetyConcern": "entityId",
  "FibreShipment": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "dispatch-fibre-shipment": {
    "objectType": "FibreShipment",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
