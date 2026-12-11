# Working on the MASAR backend

- Keep MASAR a single deployable API. Follow the direct project references in the backend README. Keep Domain independent and place HTTP concerns in Api. Wire infrastructure into the host in Api.
- Use nullable reference types, file-scoped namespaces, PascalCase for types and public members, and descriptive names. Follow existing controller and test conventions. Use asynchronous APIs for I/O.
- Implement only approved business requirements. Add an interface or shared abstraction when a concrete use case needs it. Avoid generic repositories, CQRS scaffolding, MediatR, and service splits.
- Keep changes scoped to the backend task. Leave unrelated frontend files alone.
- Add xUnit tests for domain rules and application behavior as they appear. Exercise HTTP contracts through the API host in integration tests. Run restore, build, and test before handing off changes.
- Keep credentials, connection strings containing secrets, and signing keys out of source control, launch profiles, logs, and test fixtures. Use developer user secrets locally and environment-provided secrets or a managed secret store in deployments.
- Keep API documentation endpoints restricted to Development. Treat the health endpoint as a public liveness check and keep infrastructure details out of its response.
- Pin stable, net10.0-compatible package versions in Directory.Packages.props. Keep project-level PackageReference entries versionless. Check target frameworks and transitive compatibility, then restore and build. Resolve downgrades or conflicts at their source. Add persistence, identity, and payment dependencies only for approved implementation work.
