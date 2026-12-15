import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRadioEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalNumber: {
      displayName: 'ApprovalNumber';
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
    evidenceUrl: {
      displayName: 'EvidenceUrl';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    verificationTimestamp: {
      displayName: 'VerificationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Verify a jurisdiction-specific radio-type-approval evidence checklist (Giteki, RED, or FCC) and mark the evidence as verified or flagged for review.
   */
  export interface Params {
    readonly approvalNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceUrl: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify a jurisdiction-specific radio-type-approval evidence checklist (Giteki, RED, or FCC) and mark the evidence as verified or flagged for review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRadioEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRadioEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify a jurisdiction-specific radio-type-approval evidence checklist (Giteki, RED, or FCC) and mark the evidence as verified or flagged for review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidenceUrl
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationTimestamp]
 */
export interface verifyRadioEvidence extends ActionDefinition<verifyRadioEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRadioEvidence';
    description: 'Verify a jurisdiction-specific radio-type-approval evidence checklist (Giteki, RED, or FCC) and mark the evidence as verified or flagged for review.';
    displayName: 'Verify Radio Evidence';
    modifiedEntities: {
      RadioApprovalEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRadioEvidence.ParamsDefinition;
    rid: 'ri.action.verify-radio-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-radio-evidence';

    signatures: verifyRadioEvidence.Signatures;
  };
  apiName: 'verifyRadioEvidence';
  type: 'action';
  unsanitizedApiName: 'verify-radio-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRadioEvidence: verifyRadioEvidence = {
  apiName: 'verifyRadioEvidence',
  type: 'action',
  unsanitizedApiName: 'verify-radio-evidence',
  osdkMetadata: $osdkMetadata,
};
