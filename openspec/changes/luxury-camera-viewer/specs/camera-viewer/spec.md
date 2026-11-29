# Specification: camera-viewer

## ADDED Requirements

### Requirement: Shared viewer component

The system SHALL provide one React component, exported from `@atelier/viewer`, that renders the product GLB through three.js and works unchanged on web and in an Expo DOM component.

#### Scenario: Web and mobile use one surface

- **WHEN** a developer imports `CameraViewer` from `@atelier/viewer`
- **THEN** the component renders the same DOM and canvas in Vite and in a `'use dom'` Expo component
- **AND** the component imports no React Native module

### Requirement: Model lifecycle

The viewer SHALL transition deterministically through `loading`, `ready`, and `error` and SHALL render a distinct state for each.

#### Scenario: Model loads

- **WHEN** the GLB request succeeds and the scene is built
- **THEN** the viewer enters `ready` and exposes the five named parts

#### Scenario: Model fails

- **WHEN** the GLB request or WebGL context creation fails
- **THEN** the viewer enters `error` and renders a retry control
- **AND** it does not render a blank canvas as a false success

### Requirement: Part interaction

The viewer SHALL expose named parts and SHALL support focusing one part and exploding all parts.

#### Scenario: Focus a part

- **WHEN** a part is selected from the parts list or the canvas
- **THEN** that part is highlighted and the camera animates toward it
- **AND** selecting `null` restores the full product view

#### Scenario: Explode

- **WHEN** explode is enabled
- **THEN** each part translates along its own axis by a fixed offset
- **AND** reset returns every transform to identity

### Requirement: Finish selection

The viewer SHALL change finish by mutating the existing PBR material parameters without reloading the model.

#### Scenario: Change finish

- **WHEN** the user selects a finish
- **THEN** body colour, metalness, and roughness update in place
- **AND** the active finish value is visible on the control

### Requirement: Accessibility and motion

The viewer SHALL honour `prefers-reduced-motion` and SHALL provide keyboard-operable controls with labels.

#### Scenario: Reduced motion

- **WHEN** the OS requests reduced motion
- **THEN** auto-rotate and animated camera moves are disabled
- **AND** all controls still change state
