import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performEndOfLineScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCategory: {
      displayName: 'DefectCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reworkCount: {
      displayName: 'ReworkCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Execute an end-of-line quality screening pass on a device unit, recording defect categories and determining pass, fail, or rework outcome.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCategory: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reworkCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly screeningResult: ActionParam.PrimitiveType<'string'>;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute an end-of-line quality screening pass on a device unit, recording defect categories and determining pass, fail, or rework outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performEndOfLineScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performEndOfLineScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute an end-of-line quality screening pass on a device unit, recording defect categories and determining pass, fail, or rework outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} defectCategory
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"integer">} [reworkCount]
 * @param {ActionParam.PrimitiveType<"string">} screeningResult
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performEndOfLineScreening extends ActionDefinition<performEndOfLineScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performEndOfLineScreening';
    description: 'Execute an end-of-line quality screening pass on a device unit, recording defect categories and determining pass, fail, or rework outcome.';
    displayName: 'Perform End-of-Line Screening';
    modifiedEntities: {
      EndOfLineScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: performEndOfLineScreening.ParamsDefinition;
    rid: 'ri.action.perform-end-of-line-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-end-of-line-screening';

    signatures: performEndOfLineScreening.Signatures;
  };
  apiName: 'performEndOfLineScreening';
  type: 'action';
  unsanitizedApiName: 'perform-end-of-line-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const performEndOfLineScreening: performEndOfLineScreening = {
  apiName: 'performEndOfLineScreening',
  type: 'action',
  unsanitizedApiName: 'perform-end-of-line-screening',
  osdkMetadata: $osdkMetadata,
};
