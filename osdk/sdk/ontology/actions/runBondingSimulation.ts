import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runBondingSimulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    convergenceError: {
      displayName: 'ConvergenceError';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
    isConverged: {
      displayName: 'IsConverged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    peakBondingForceN: {
      displayName: 'PeakBondingForceN';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    simulationTimestamp: {
      displayName: 'SimulationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalSteps: {
      displayName: 'TotalSteps';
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
  };

  /**
   * Initiate a time-stepped physics simulation of the OCA lamination press for a display-bonding-cell, recording convergence and peak force metrics.
   */
  export interface Params {
    readonly convergenceError?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConverged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly peakBondingForceN: ActionParam.PrimitiveType<'double'>;

    readonly simulationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalSteps: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a time-stepped physics simulation of the OCA lamination press for a display-bonding-cell, recording convergence and peak force metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runBondingSimulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runBondingSimulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a time-stepped physics simulation of the OCA lamination press for a display-bonding-cell, recording convergence and peak force metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [convergenceError]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConverged]
 * @param {ActionParam.PrimitiveType<"double">} peakBondingForceN
 * @param {ActionParam.PrimitiveType<"timestamp">} simulationTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} totalSteps
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runBondingSimulation extends ActionDefinition<runBondingSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runBondingSimulation';
    description: 'Initiate a time-stepped physics simulation of the OCA lamination press for a display-bonding-cell, recording convergence and peak force metrics.';
    displayName: 'Run Bonding Simulation';
    modifiedEntities: {
      PhysicsSimulationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: runBondingSimulation.ParamsDefinition;
    rid: 'ri.action.run-bonding-simulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-bonding-simulation';

    signatures: runBondingSimulation.Signatures;
  };
  apiName: 'runBondingSimulation';
  type: 'action';
  unsanitizedApiName: 'run-bonding-simulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runBondingSimulation: runBondingSimulation = {
  apiName: 'runBondingSimulation',
  type: 'action',
  unsanitizedApiName: 'run-bonding-simulation',
  osdkMetadata: $osdkMetadata,
};
