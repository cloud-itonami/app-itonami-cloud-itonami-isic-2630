import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateBondingPress {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellIdentifier: {
      displayName: 'CellIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cycleTimeMs: {
      displayName: 'CycleTimeMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isCalibrated: {
      displayName: 'IsCalibrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    laminationTempC: {
      displayName: 'LaminationTempC';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pressForceN: {
      displayName: 'PressForceN';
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
   * Run calibration verification on a robot display-bonding-cell press, updating calibration status and recording force and temperature parameters.
   */
  export interface Params {
    readonly cellIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleTimeMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly laminationTempC: ActionParam.PrimitiveType<'double'>;

    readonly pressForceN: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run calibration verification on a robot display-bonding-cell press, updating calibration status and recording force and temperature parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateBondingPress.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateBondingPress.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run calibration verification on a robot display-bonding-cell press, updating calibration status and recording force and temperature parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [cycleTimeMs]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCalibrated]
 * @param {ActionParam.PrimitiveType<"double">} laminationTempC
 * @param {ActionParam.PrimitiveType<"double">} pressForceN
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateBondingPress extends ActionDefinition<calibrateBondingPress.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateBondingPress';
    description: 'Run calibration verification on a robot display-bonding-cell press, updating calibration status and recording force and temperature parameters.';
    displayName: 'Calibrate Bonding Press';
    modifiedEntities: {
      DisplayBondingPress: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateBondingPress.ParamsDefinition;
    rid: 'ri.action.calibrate-bonding-press';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-bonding-press';

    signatures: calibrateBondingPress.Signatures;
  };
  apiName: 'calibrateBondingPress';
  type: 'action';
  unsanitizedApiName: 'calibrate-bonding-press';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateBondingPress: calibrateBondingPress = {
  apiName: 'calibrateBondingPress',
  type: 'action',
  unsanitizedApiName: 'calibrate-bonding-press',
  osdkMetadata: $osdkMetadata,
};
