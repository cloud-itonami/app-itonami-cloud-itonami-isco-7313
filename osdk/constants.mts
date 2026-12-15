export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7313" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-731-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jewelleryworkshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7313" as const;
export const ONTOLOGY_DISPLAY_NAME = "Jewellery Workshop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7313 (Jewellery and Precious Metal Workers) covering workshop crew scheduling, task assignment, precious-metal inventory tracking, and governor-gated coordination decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jewellery-workshop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrewMember": "entityId",
  "WorkshopTask": "entityId",
  "PreciousMetalInventory": "entityId",
  "CoordinationDecision": "entityId",
  "LogisticsShipment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "WorkshopTask",
    "primaryKey": "entityId"
  },
  "audit-inventory-custody": {
    "objectType": "PreciousMetalInventory",
    "primaryKey": "entityId"
  },
  "escalate-coordination-decision": {
    "objectType": "CoordinationDecision",
    "primaryKey": "entityId"
  },
  "dispatch-logistics-shipment": {
    "objectType": "LogisticsShipment",
    "primaryKey": "entityId"
  },
  "complete-workshop-task": {
    "objectType": "WorkshopTask",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
