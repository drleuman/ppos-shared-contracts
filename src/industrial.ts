/**
 * Industrial Node and Machine States
 */
export enum IndustrialNodeMachineState {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  DEGRADED = 'DEGRADED',
  MAINTENANCE = 'MAINTENANCE',
  SATURATED = 'SATURATED'
}

export enum IndustrialWorkerState {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  BUSY = 'BUSY',
  ERROR = 'ERROR',
  DEGRADED = 'DEGRADED'
}

/**
 * Manufacturing and Dispatch Lifecycles
 */
export enum ManufacturingDispatchLifecycle {
  PENDING = 'PENDING',
  QUEUED = 'QUEUED',
  ASSIGNED = 'ASSIGNED',
  IN_PRODUCTION = 'IN_PRODUCTION',
  POST_PROCESSING = 'POST_PROCESSING',
  CERTIFICATION = 'CERTIFICATION',
  READY_TO_SHIP = 'READY_TO_SHIP',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export enum CapacityReservationLifecycle {
  ACTIVE = 'ACTIVE',
  CONFIRMED = 'CONFIRMED',
  RELEASED = 'RELEASED',
  EXPIRED = 'EXPIRED',
  FAILED = 'FAILED'
}

/**
 * Forensic, Autofix, and Certification States
 */
export enum PreflightForensicState {
  NOT_REQUESTED = 'NOT_REQUESTED',
  PENDING = 'PENDING',
  RUNNING = 'RUNNING',
  PASSED = 'PASSED',
  WARNING = 'WARNING',
  FAILED = 'FAILED'
}

export enum AutofixState {
  NOT_REQUESTED = 'NOT_REQUESTED',
  PENDING = 'PENDING',
  RUNNING = 'RUNNING',
  APPLIED = 'APPLIED',
  PARTIAL = 'PARTIAL',
  FAILED = 'FAILED'
}

export enum CertificationState {
  NOT_REQUESTED = 'NOT_REQUESTED',
  PENDING = 'PENDING',
  CERTIFIED = 'CERTIFIED',
  REJECTED = 'REJECTED',
  FAILED = 'FAILED'
}

/**
 * Core Industrial Node Contracts
 */
export interface IndustrialNode {
  id: string;
  name: string;
  region: string;
  tier: 'PREMIER' | 'CERTIFIED' | 'SANDBOX';
  machineState: IndustrialNodeMachineState;
  workerState: IndustrialWorkerState;
  capabilities: string[];
  lastHeartbeatAt: string;
}

export interface IndustrialNodeHeartbeat {
  nodeId: string;
  timestamp: string;
  machineState: IndustrialNodeMachineState;
  workerState: IndustrialWorkerState;
  loadFactor: number; // 0.0 to 1.0
  activeJobId?: string;
}

/**
 * Telemetry Contracts
 */
export interface IndustrialTelemetryHistoryPoint {
  timestamp: string;
  loadFactor: number;
  machineState: IndustrialNodeMachineState;
  workerState: IndustrialWorkerState;
}

export interface IndustrialNodeTelemetry {
  nodeId: string;
  uptimePercentage: number;
  heartbeatSuccessRate: number;
  history: IndustrialTelemetryHistoryPoint[];
}

export interface IndustrialTelemetryOverview {
  snapshotAt: string;
  totalNodes: number;
  onlineNodes: number;
  avgLoadFactor: number;
  regionDistribution: Record<string, number>;
}

/**
 * Dispatch and Manufacturing Contracts
 */
export interface ManufacturingDispatch {
  dispatchId: string;
  jobId: string;
  targetNodeId: string;
  lifecycle: ManufacturingDispatchLifecycle;
  createdAt: string;
  updatedAt: string;
  artifactReference?: PreflightArtifactReference;
}

export interface ManufacturingDispatchStatus {
  dispatchId: string;
  lifecycle: ManufacturingDispatchLifecycle;
  nodeId: string;
  progressPercentage: number;
  estimatedCompletionAt?: string;
}

export interface ManufacturingDispatchTimelineEvent {
  eventId: string;
  dispatchId: string;
  lifecycle: ManufacturingDispatchLifecycle;
  timestamp: string;
  message?: string;
  metadata?: Record<string, any>;
}

/**
 * Capacity Reservation Contracts
 */
export interface CapacityReservation {
  reservationId: string;
  nodeId: string;
  lifecycle: CapacityReservationLifecycle;
  reservedAt: string;
  expiresAt: string;
  confirmedAt?: string;
  units: number; // Capacity units reserved
}

export interface CapacityReservationStatus {
  reservationId: string;
  lifecycle: CapacityReservationLifecycle;
  nodeId: string;
  remainingTimeSeconds: number;
}

/**
 * Federation and Topology Contracts
 */
export interface FederationRegionHealth {
  region: string;
  healthScore: number; // 0 to 100
  status: 'HEALTHY' | 'DEGRADED' | 'CRITICAL';
  activeNodes: number;
  pendingDispatches: number;
}

export interface FederationTopologyOverview {
  version: string;
  regions: FederationRegionHealth[];
  updatedAt: string;
}

/**
 * Preflight and Forensic Contracts
 */
export interface PreflightArtifactReference {
  artifactId: string;
  checksumSha256: string;
  uri: string;
  mimeType: string;
  sizeBytes: number;
}

/**
 * DTOs for API Boundaries
 */

export interface SubmitHeartbeatRequest {
  nodeId: string;
  timestamp: string;
  machineState: IndustrialNodeMachineState;
  workerState: IndustrialWorkerState;
  loadFactor: number;
  activeJobId?: string;
  telemetryMetadata?: Record<string, any>;
}

export interface SubmitHeartbeatResponse {
  success: boolean;
  serverTime: string;
  nextExpectedHeartbeatInSeconds: number;
  commandDirective?: 'RESTART' | 'STOP' | 'RECONFIGURE';
}

export interface DispatchScoreRequest {
  jobId: string;
  potentialNodeIds: string[];
  priority?: 'LOW' | 'NORMAL' | 'HIGH' | 'CRITICAL';
}

export interface DispatchScoreResponse {
  scores: Array<{
    nodeId: string;
    score: number; // 0 to 1.0, higher is better
    reasoning?: string;
  }>;
}

export interface CreateManufacturingDispatchRequest {
  jobId: string;
  nodeId: string;
  reservationId?: string;
  artifactReference: PreflightArtifactReference;
}

export interface CreateManufacturingDispatchResponse {
  dispatchId: string;
  lifecycle: ManufacturingDispatchLifecycle;
  acceptedAt: string;
}

export interface ReserveCapacityRequest {
  nodeId: string;
  units: number;
  durationSeconds: number;
}

export interface ReserveCapacityResponse {
  reservationId: string;
  lifecycle: CapacityReservationLifecycle;
  expiresAt: string;
}

export interface DispatchTimelineResponse {
  dispatchId: string;
  events: ManufacturingDispatchTimelineEvent[];
}

export interface FederationTopologyResponse {
  topology: FederationTopologyOverview;
}
