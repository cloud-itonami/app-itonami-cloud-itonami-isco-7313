import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkshopCrewMember } from './WorkshopCrewMember.js';
import type { PreciousMetalInventory } from './PreciousMetalInventory.js';
import type { CoordinationDecision } from './CoordinationDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WorkshopTask {
  export type PropertyKeys =
    | 'completionStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedDurationMinutes'
    | 'executionMode'
    | 'governanceStatus'
    | 'priorityTier'
    | 'taskDescription'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedCrewMembers: $SingleLinkAccessor<WorkshopCrewMember>;
    readonly consumedInventoryRecords: PreciousMetalInventory.ObjectSet;
    readonly governingDecision: $SingleLinkAccessor<CoordinationDecision>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletionStatus'
     */
    readonly completionStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationMinutes'
     */
    readonly estimatedDurationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PriorityTier'
     */
    readonly priorityTier: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskDescription'
     */
    readonly taskDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WorkshopTask, WorkshopTask.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkshopTask.Props = keyof WorkshopTask.Props,
  > = $Osdk.Instance<WorkshopTask, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkshopTask.Props = keyof WorkshopTask.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkshopTask extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkshopTask';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkshopTask.ObjectSet;
    props: WorkshopTask.Props;
    linksType: WorkshopTask.Links;
    strictProps: WorkshopTask.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WorkshopTask';
    description: 'A discrete production or logistics task within the jewellery workshop, assigned to crew and governed by the coordination actor.';
    displayName: 'Workshop Task';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedCrewMembers: $ObjectMetadata.Link<WorkshopCrewMember, false>;
      consumedInventoryRecords: $ObjectMetadata.Link<PreciousMetalInventory, true>;
      governingDecision: $ObjectMetadata.Link<CoordinationDecision, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletionStatus'
       */
      completionStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationMinutes'
       */
      estimatedDurationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PriorityTier'
       */
      priorityTier: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskDescription'
       */
      taskDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WorkshopTask';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkshopTask = {
  type: 'object',
  apiName: 'WorkshopTask',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkshopTask',
  },
} satisfies WorkshopTask & { internalDoNotUseMetadata: { rid: string } } as WorkshopTask;
