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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7313 under ADR-2608130100 and ADR-0093.",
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

export const objWorkshopCrewMember = defineObject({
  apiName: "WorkshopCrewMember",
  displayName: "Workshop Crew Member",
  pluralDisplayName: "Workshop Crew Members",
  description: "An individual worker assigned to a jewellery workshop, tracked under ISCO-08 7313 occupational classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    iscoOccupationCode: str(),
    certificationLevel: int(),
    activeStatus: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkshopTask = defineObject({
  apiName: "WorkshopTask",
  displayName: "Workshop Task",
  pluralDisplayName: "Workshop Tasks",
  description: "A discrete production or logistics task within the jewellery workshop, assigned to crew and governed by the coordination actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedDurationMinutes: int(),
    priorityTier: int(),
    completionStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreciousMetalInventory = defineObject({
  apiName: "PreciousMetalInventory",
  displayName: "Precious Metal Inventory Record",
  pluralDisplayName: "Precious Metal Inventory Records",
  description: "An inventory entry tracking precious metal stock (gold, silver, platinum, etc.) within the workshop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metalType: str(),
    purityKarats: int(),
    weightGrams: dbl(),
    custodyChainIntact: bool(),
    lastAuditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationDecision = defineObject({
  apiName: "CoordinationDecision",
  displayName: "Coordination Decision",
  pluralDisplayName: "Coordination Decisions",
  description: "A governor-gated decision record produced by the JewelCoordGovernor actor during the decide phase of the state graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionRationale: str(),
    governorApprovalRequired: bool(),
    escalationLevel: int(),
    decisionTimestamp: ts(),
    commitStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsShipment = defineObject({
  apiName: "LogisticsShipment",
  displayName: "Logistics Shipment",
  pluralDisplayName: "Logistics Shipments",
  description: "A shipment record tracking the movement of finished jewellery or raw materials between the workshop and external partners.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentDestination: str(),
    totalWeightGrams: dbl(),
    insuranceCoverageActive: bool(),
    dispatchedAt: ts(),
    deliveryConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToTask = defineLink({
  apiName: "crewAssignedToTask",
  one: {
    object: objWorkshopCrewMember,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopTask,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskConsumesInventory = defineLink({
  apiName: "taskConsumesInventory",
  one: {
    object: objWorkshopTask,
    metadata: {
      apiName: "consumedInventoryRecords",
      displayName: "consumedInventoryRecords",
      pluralDisplayName: "consumedInventoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreciousMetalInventory,
    metadata: {
      apiName: "consumingTasks",
      displayName: "consumingTasks",
      pluralDisplayName: "consumingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionGovernsTask = defineLink({
  apiName: "decisionGovernsTask",
  one: {
    object: objCoordinationDecision,
    metadata: {
      apiName: "governedTasks",
      displayName: "governedTasks",
      pluralDisplayName: "governedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopTask,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentContainsInventory = defineLink({
  apiName: "shipmentContainsInventory",
  one: {
    object: objLogisticsShipment,
    metadata: {
      apiName: "containedInventoryRecords",
      displayName: "containedInventoryRecords",
      pluralDisplayName: "containedInventoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreciousMetalInventory,
    metadata: {
      apiName: "containingShipments",
      displayName: "containingShipments",
      pluralDisplayName: "containingShipments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewOperatesShipment = defineLink({
  apiName: "crewOperatesShipment",
  one: {
    object: objWorkshopCrewMember,
    metadata: {
      apiName: "operatedShipments",
      displayName: "operatedShipments",
      pluralDisplayName: "operatedShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsShipment,
    metadata: {
      apiName: "operatingCrewMembers",
      displayName: "operatingCrewMembers",
      pluralDisplayName: "operatingCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objWorkshopTask,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew to Task",
  description: "Assigns a qualified workshop crew member to a specific task, validating certification level against task requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    priorityTier: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditInventoryCustody = defineCreateObjectAction({
  objectType: objPreciousMetalInventory,
  apiName: "audit-inventory-custody",
  displayName: "Audit Inventory Custody",
  description: "Performs a physical audit of precious metal stock, updating the custody chain verification and last audit timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metalType: reqStr(),
    purityKarats: reqInt(),
    weightGrams: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateCoordinationDecision = defineCreateObjectAction({
  objectType: objCoordinationDecision,
  apiName: "escalate-coordination-decision",
  displayName: "Escalate Coordination Decision",
  description: "Escalates a governor-gated decision to a higher approval tier when automated governance cannot resolve it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionRationale: reqStr(),
    governorApprovalRequired: reqBool(),
    escalationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchLogisticsShipment = defineCreateObjectAction({
  objectType: objLogisticsShipment,
  apiName: "dispatch-logistics-shipment",
  displayName: "Dispatch Logistics Shipment",
  description: "Initiates the dispatch of a shipment, triggering insurance verification and custody chain handoff.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentDestination: reqStr(),
    totalWeightGrams: reqDbl(),
    insuranceCoverageActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteWorkshopTask = defineCreateObjectAction({
  objectType: objWorkshopTask,
  apiName: "complete-workshop-task",
  displayName: "Complete Workshop Task",
  description: "Marks a workshop task as completed and triggers inventory reconciliation for consumed precious metals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    priorityTier: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
