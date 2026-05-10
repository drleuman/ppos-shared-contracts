import * as contracts from '../index';


/**
 * Type check script to prove:
 * 1. New types compile.
 * 2. Public exports are accessible from the package root.
 * 3. Enums match the lifecycle names exactly.
 */

// 1. Verify Enums
const machineStates: contracts.IndustrialNodeMachineState[] = [
  contracts.IndustrialNodeMachineState.ONLINE,
  contracts.IndustrialNodeMachineState.OFFLINE,
  contracts.IndustrialNodeMachineState.DEGRADED,
  contracts.IndustrialNodeMachineState.MAINTENANCE,
  contracts.IndustrialNodeMachineState.SATURATED
];

const workerStates: contracts.IndustrialWorkerState[] = [
  contracts.IndustrialWorkerState.ONLINE,
  contracts.IndustrialWorkerState.OFFLINE,
  contracts.IndustrialWorkerState.BUSY,
  contracts.IndustrialWorkerState.ERROR,
  contracts.IndustrialWorkerState.DEGRADED
];

const dispatchLifecycles: contracts.ManufacturingDispatchLifecycle[] = [
  contracts.ManufacturingDispatchLifecycle.PENDING,
  contracts.ManufacturingDispatchLifecycle.QUEUED,
  contracts.ManufacturingDispatchLifecycle.ASSIGNED,
  contracts.ManufacturingDispatchLifecycle.IN_PRODUCTION,
  contracts.ManufacturingDispatchLifecycle.POST_PROCESSING,
  contracts.ManufacturingDispatchLifecycle.CERTIFICATION,
  contracts.ManufacturingDispatchLifecycle.READY_TO_SHIP,
  contracts.ManufacturingDispatchLifecycle.COMPLETED,
  contracts.ManufacturingDispatchLifecycle.FAILED
];

const reservationLifecycles: contracts.CapacityReservationLifecycle[] = [
  contracts.CapacityReservationLifecycle.ACTIVE,
  contracts.CapacityReservationLifecycle.CONFIRMED,
  contracts.CapacityReservationLifecycle.RELEASED,
  contracts.CapacityReservationLifecycle.EXPIRED,
  contracts.CapacityReservationLifecycle.FAILED
];

const forensicStates: contracts.PreflightForensicState[] = [
  contracts.PreflightForensicState.NOT_REQUESTED,
  contracts.PreflightForensicState.PENDING,
  contracts.PreflightForensicState.RUNNING,
  contracts.PreflightForensicState.PASSED,
  contracts.PreflightForensicState.WARNING,
  contracts.PreflightForensicState.FAILED
];

const autofixStates: contracts.AutofixState[] = [
  contracts.AutofixState.NOT_REQUESTED,
  contracts.AutofixState.PENDING,
  contracts.AutofixState.RUNNING,
  contracts.AutofixState.APPLIED,
  contracts.AutofixState.PARTIAL,
  contracts.AutofixState.FAILED
];

const certificationStates: contracts.CertificationState[] = [
  contracts.CertificationState.NOT_REQUESTED,
  contracts.CertificationState.PENDING,
  contracts.CertificationState.CERTIFIED,
  contracts.CertificationState.REJECTED,
  contracts.CertificationState.FAILED
];

// 2. Verify DTOs and Interfaces
const heartbeatReq: contracts.SubmitHeartbeatRequest = {
  nodeId: 'node-1',
  timestamp: new Date().toISOString(),
  machineState: contracts.IndustrialNodeMachineState.ONLINE,
  workerState: contracts.IndustrialWorkerState.BUSY,
  loadFactor: 0.5
};

const heartbeatRes: contracts.SubmitHeartbeatResponse = {
  success: true,
  serverTime: new Date().toISOString(),
  nextExpectedHeartbeatInSeconds: 30
};

const dispatchReq: contracts.CreateManufacturingDispatchRequest = {
  jobId: 'job-1',
  nodeId: 'node-1',
  artifactReference: {
    artifactId: 'art-1',
    checksumSha256: 'sha256...',
    uri: 's3://...',
    mimeType: 'application/pdf',
    sizeBytes: 1024
  }
};

const reservationReq: contracts.ReserveCapacityRequest = {
  nodeId: 'node-1',
  units: 10,
  durationSeconds: 3600
};

const topologyRes: contracts.FederationTopologyResponse = {
  topology: {
    version: '1.0',
    regions: [
      {
        region: 'us-east-1',
        healthScore: 95,
        status: 'HEALTHY',
        activeNodes: 10,
        pendingDispatches: 2
      }
    ],
    updatedAt: new Date().toISOString()
  }
};

console.log('Compilation and Type Check Passed: All industrial contracts are valid and accessible.');
