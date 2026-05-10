# PrintPrice OS Shared Contracts

This repository contains the canonical TypeScript contract definitions, enums, and DTOs used across the PrintPrice OS ecosystem, including the Control Plane, Preflight Service, and Industrial Nodes.

## Industrial Integration (Phase 1)

This package includes the formal contracts required for real manufacturing telemetry, dispatch orchestration, and capacity management.

### Key Components

- **Industrial Node & Telemetry**: Contracts for node health (`IndustrialNode`), real-time heartbeats (`IndustrialNodeHeartbeat`), and historical telemetry (`IndustrialNodeTelemetry`).
- **Manufacturing Dispatch**: Lifecycle management for job routing (`ManufacturingDispatch`) and event tracking (`ManufacturingDispatchTimelineEvent`).
- **Capacity Reservation**: Engine for locking industrial resources (`CapacityReservation`) to prevent over-allocation.
- **Federation Topology**: Overview of regional health and node distribution (`FederationTopologyOverview`).
- **Preflight & Artifacts**: Forensic states and artifact references for production handoff.

### Standardized Lifecycles (Enums)

- **ManufacturingDispatchLifecycle**: `PENDING`, `QUEUED`, `ASSIGNED`, `IN_PRODUCTION`, `POST_PROCESSING`, `CERTIFICATION`, `READY_TO_SHIP`, `COMPLETED`, `FAILED`.
- **CapacityReservationLifecycle**: `ACTIVE`, `CONFIRMED`, `RELEASED`, `EXPIRED`, `FAILED`.
- **IndustrialNodeMachineState**: `ONLINE`, `OFFLINE`, `DEGRADED`, `MAINTENANCE`, `SATURATED`.
- **IndustrialWorkerState**: `ONLINE`, `OFFLINE`, `BUSY`, `ERROR`, `DEGRADED`.
- **PreflightForensicState**: `NOT_REQUESTED`, `PENDING`, `RUNNING`, `PASSED`, `WARNING`, `FAILED`.

### API Boundaries (DTOs)

The package provides interfaces for API requests and responses:
- `SubmitHeartbeatRequest` / `SubmitHeartbeatResponse`
- `DispatchScoreRequest` / `DispatchScoreResponse`
- `CreateManufacturingDispatchRequest` / `CreateManufacturingDispatchResponse`
- `ReserveCapacityRequest` / `ReserveCapacityResponse`
- `FederationTopologyResponse`

## Installation

```bash
npm install @ppos/shared-contracts
```

## Usage

```typescript
import { ManufacturingDispatchLifecycle, IndustrialNode } from '@ppos/shared-contracts';

const status: ManufacturingDispatchLifecycle = ManufacturingDispatchLifecycle.IN_PRODUCTION;
```

## Verification

To ensure type safety and contract integrity:
```bash
npm run build
```
This will compile all TypeScript definitions and run a internal type-check suite in `src/__tests__`.