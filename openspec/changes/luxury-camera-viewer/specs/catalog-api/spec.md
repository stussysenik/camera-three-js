# Specification: catalog-api

## ADDED Requirements

### Requirement: Product endpoint

The API SHALL serve the product record from a single typed source and SHALL NOT hardcode product copy in clients.

#### Scenario: Fetch product

- **WHEN** a client requests `GET /product`
- **THEN** the response contains id, name, subtitle, description, and model paths
- **AND** the response validates against the shared `Product` type

### Requirement: Part and finish endpoints

The API SHALL serve the ordered parts and finishes used by the viewer.

#### Scenario: Fetch parts

- **WHEN** a client requests `GET /parts`
- **THEN** the response contains the five part ids in scene order with labels and descriptions

#### Scenario: Fetch finishes

- **WHEN** a client requests `GET /finishes`
- **THEN** the response contains finishes with material parameter objects

### Requirement: Typed client

Both apps SHALL consume the API through one typed client with a configurable base URL.

#### Scenario: Client used by both surfaces

- **WHEN** the web app and the mobile app fetch catalog data
- **THEN** both call the same `createCatalogClient` function
- **AND** a malformed response raises a typed error
