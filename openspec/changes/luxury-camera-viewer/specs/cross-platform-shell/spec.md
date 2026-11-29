# Specification: cross-platform-shell

## ADDED Requirements

### Requirement: Web shell

The web app SHALL render the shared viewer with a scroll narrative and SHALL expose the API catalog.

#### Scenario: Web boot

- **WHEN** the web app is opened
- **THEN** the viewer shows the loading state, then the ready state
- **AND** section navigation reaches every narrative section

### Requirement: Mobile shell

The mobile app SHALL render the same viewer inside an Expo DOM component and SHALL keep native navigation outside the WebView.

#### Scenario: Native boot

- **WHEN** the Expo app is opened on a device or simulator
- **THEN** a native header wraps the DOM viewer
- **AND** the viewer receives catalog props from the native parent

#### Scenario: AR action

- **WHEN** the user taps the AR action on iOS
- **THEN** the native parent opens the USDZ asset through Quick Look
- **AND** on unsupported platforms the action is absent

### Requirement: Surface commands

The root manifest SHALL expose one command per surface and SHALL release ports on interrupt.

#### Scenario: Start all surfaces

- **WHEN** `pnpm dev` is run
- **THEN** web, api, and mobile dev processes start concurrently

#### Scenario: Start one surface

- **WHEN** `pnpm dev:web` is run
- **THEN** only the web surface starts on a pinned port
