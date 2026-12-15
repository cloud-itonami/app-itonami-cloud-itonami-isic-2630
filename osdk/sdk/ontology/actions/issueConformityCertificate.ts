import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueConformityCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificateNumber: {
      displayName: 'CertificateNumber';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuanceTimestamp: {
      displayName: 'IssuanceTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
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
    validityPeriodDays: {
      displayName: 'ValidityPeriodDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Issue a radio-conformity certificate for a device unit after all evidence checks and end-of-line screening have been completed successfully.
   */
  export interface Params {
    readonly certificateNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validityPeriodDays?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a radio-conformity certificate for a device unit after all evidence checks and end-of-line screening have been completed successfully.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueConformityCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueConformityCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a radio-conformity certificate for a device unit after all evidence checks and end-of-line screening have been completed successfully.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificateNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuanceTimestamp
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [validityPeriodDays]
 */
export interface issueConformityCertificate extends ActionDefinition<issueConformityCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueConformityCertificate';
    description: 'Issue a radio-conformity certificate for a device unit after all evidence checks and end-of-line screening have been completed successfully.';
    displayName: 'Issue Conformity Certificate';
    modifiedEntities: {
      RadioConformityCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: issueConformityCertificate.ParamsDefinition;
    rid: 'ri.action.issue-conformity-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-conformity-certificate';

    signatures: issueConformityCertificate.Signatures;
  };
  apiName: 'issueConformityCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-conformity-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueConformityCertificate: issueConformityCertificate = {
  apiName: 'issueConformityCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-conformity-certificate',
  osdkMetadata: $osdkMetadata,
};
