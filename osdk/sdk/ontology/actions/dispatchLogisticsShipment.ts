import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchLogisticsShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryConfirmed: {
      displayName: 'DeliveryConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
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
    insuranceCoverageActive: {
      displayName: 'InsuranceCoverageActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    shipmentDestination: {
      displayName: 'ShipmentDestination';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalWeightGrams: {
      displayName: 'TotalWeightGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Initiates the dispatch of a shipment, triggering insurance verification and custody chain handoff.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly insuranceCoverageActive: ActionParam.PrimitiveType<'boolean'>;

    readonly shipmentDestination: ActionParam.PrimitiveType<'string'>;

    readonly totalWeightGrams: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates the dispatch of a shipment, triggering insurance verification and custody chain handoff.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchLogisticsShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchLogisticsShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates the dispatch of a shipment, triggering insurance verification and custody chain handoff.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [deliveryConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} insuranceCoverageActive
 * @param {ActionParam.PrimitiveType<"string">} shipmentDestination
 * @param {ActionParam.PrimitiveType<"double">} totalWeightGrams
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchLogisticsShipment extends ActionDefinition<dispatchLogisticsShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchLogisticsShipment';
    description: 'Initiates the dispatch of a shipment, triggering insurance verification and custody chain handoff.';
    displayName: 'Dispatch Logistics Shipment';
    modifiedEntities: {
      LogisticsShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchLogisticsShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-logistics-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-logistics-shipment';

    signatures: dispatchLogisticsShipment.Signatures;
  };
  apiName: 'dispatchLogisticsShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-logistics-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchLogisticsShipment: dispatchLogisticsShipment = {
  apiName: 'dispatchLogisticsShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-logistics-shipment',
  osdkMetadata: $osdkMetadata,
};
