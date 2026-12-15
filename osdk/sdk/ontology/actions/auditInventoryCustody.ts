import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace auditInventoryCustody {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    custodyChainIntact: {
      displayName: 'CustodyChainIntact';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAuditTimestamp: {
      displayName: 'LastAuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    metalType: {
      displayName: 'MetalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    purityKarats: {
      displayName: 'PurityKarats';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    weightGrams: {
      displayName: 'WeightGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Performs a physical audit of precious metal stock, updating the custody chain verification and last audit timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly custodyChainIntact?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly metalType: ActionParam.PrimitiveType<'string'>;

    readonly purityKarats: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightGrams: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs a physical audit of precious metal stock, updating the custody chain verification and last audit timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: auditInventoryCustody.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<auditInventoryCustody.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs a physical audit of precious metal stock, updating the custody chain verification and last audit timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [custodyChainIntact]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} metalType
 * @param {ActionParam.PrimitiveType<"integer">} purityKarats
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightGrams
 */
export interface auditInventoryCustody extends ActionDefinition<auditInventoryCustody.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'auditInventoryCustody';
    description: 'Performs a physical audit of precious metal stock, updating the custody chain verification and last audit timestamp.';
    displayName: 'Audit Inventory Custody';
    modifiedEntities: {
      PreciousMetalInventory: {
        created: true;
        modified: false;
      };
    };
    parameters: auditInventoryCustody.ParamsDefinition;
    rid: 'ri.action.audit-inventory-custody';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'audit-inventory-custody';

    signatures: auditInventoryCustody.Signatures;
  };
  apiName: 'auditInventoryCustody';
  type: 'action';
  unsanitizedApiName: 'audit-inventory-custody';
  osdkMetadata: typeof $osdkMetadata;
}

export const auditInventoryCustody: auditInventoryCustody = {
  apiName: 'auditInventoryCustody',
  type: 'action',
  unsanitizedApiName: 'audit-inventory-custody',
  osdkMetadata: $osdkMetadata,
};
