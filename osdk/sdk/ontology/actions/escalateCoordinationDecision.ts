import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateCoordinationDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commitStatus: {
      displayName: 'CommitStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionRationale: {
      displayName: 'DecisionRationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    escalationLevel: {
      displayName: 'EscalationLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    governorApprovalRequired: {
      displayName: 'GovernorApprovalRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
  };

  /**
   * Escalates a governor-gated decision to a higher approval tier when automated governance cannot resolve it.
   */
  export interface Params {
    readonly commitStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionRationale: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationLevel: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a governor-gated decision to a higher approval tier when automated governance cannot resolve it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateCoordinationDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateCoordinationDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a governor-gated decision to a higher approval tier when automated governance cannot resolve it.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [commitStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionRationale
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} escalationLevel
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} governorApprovalRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateCoordinationDecision extends ActionDefinition<escalateCoordinationDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateCoordinationDecision';
    description: 'Escalates a governor-gated decision to a higher approval tier when automated governance cannot resolve it.';
    displayName: 'Escalate Coordination Decision';
    modifiedEntities: {
      CoordinationDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateCoordinationDecision.ParamsDefinition;
    rid: 'ri.action.escalate-coordination-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-coordination-decision';

    signatures: escalateCoordinationDecision.Signatures;
  };
  apiName: 'escalateCoordinationDecision';
  type: 'action';
  unsanitizedApiName: 'escalate-coordination-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateCoordinationDecision: escalateCoordinationDecision = {
  apiName: 'escalateCoordinationDecision',
  type: 'action',
  unsanitizedApiName: 'escalate-coordination-decision',
  osdkMetadata: $osdkMetadata,
};
