# Copilot Instructions for Banmédica NestJS Template

## Project Overview
This is a NestJS 11 template for REST APIs at Banmédica. It provides a standardized foundation for microservices with integrated Oracle DB, Redis, external service calls, health checks, and comprehensive logging.

## Architecture Patterns

### Module Structure
Follow the established module pattern in `/src/modules/`:
- **Controller**: Handle HTTP requests, validation, and OpenAPI documentation
- **Service**: Business logic and orchestration between providers
- **Provider**: Data access layer (Oracle queries, external APIs, Redis operations)
- **DTO**: API contracts with validation decorators
- **Entity**: Database entity representations
- **Mapper**: Transform between entities and DTOs

Example: See `indicadores` module for complete implementation pattern.

### Database Access Pattern
Always use the Provider pattern extending `SqlProvider` from `@banmedica-org/banmedica-libs-oracle-nest`:
```typescript
// providers/example.provider.ts
export class ExampleProvider extends SqlProvider {
  async getData(): Promise<Entity[]> {
    const poolAlias = environments.databaseConnection.poolAlias;
    const statement = { query: 'SELECT * FROM table', binds: {} };
    return this.executeQuery<Entity>(poolAlias, statement);
  }
}
```

### External Service Integration
Use NestJS HttpService with proper timeout and error handling:
```typescript
// Follow pattern in external.services.ts
private readonly apiBaseUrl = env.environments.hostHealthApi;
const response = await firstValueFrom(
  this.http.get(url, { timeout: this.timeout })
);
```

### Redis Operations
Use the centralized `RedisConfiguration` from `@banmedica-org/banmedica-libs-redis-nest`:
```typescript
// Follow pattern in ExampleRedis/exampleRedis.services.ts
await RedisConfiguration.set({ key, value, ttlSeconds: 60 });
const result = await RedisConfiguration.get({ key });
```

## Environment Configuration

All environment variables are centralized in `/src/common/config/environments.ts`. When adding new config:
1. Add to the environments object with proper type casting
2. Use `env` variables with sensible defaults
3. Group related configs (database, redis, external APIs)

## Error Handling

### Global Exception Filter
The `CatchEverythingFilter` in `/src/common/filters/exception.filter.ts` handles all unhandled exceptions:
- Development mode: Includes full error details
- Production mode: Sanitized error responses

### Service-Level Errors
Throw `HttpException` with appropriate status codes:
```typescript
if (!data) {
  throw new HttpException('Data not found', 404);
}
```

## Logging Strategy

Use `AppLogger` from `@banmedica-org/banmedica-libs-logger-nest`:
- **Development**: Single-line readable logs
- **Production**: Structured JSON logs for aggregation
- Log levels: DEBUG, INFO, WARNING, ERROR, CRITICAL

Inject in constructors and use consistently:
```typescript
this.logger.info('Operation successful', { context: data });
this.logger.error('Operation failed', error);
```

## Health Checks

Two mandatory endpoints:
- `/health-liveness`: Simple UP status for Kubernetes liveness probe
- `/health`: Comprehensive checks including Oracle DB and external dependencies

Extend `OracleHealthCheckIndicator` pattern for custom dependency checks.

## Development Workflow

### Key Commands
```bash
npm run start:dev          # Development with watch mode
npm run test:unit          # Run unit tests
npm run test:cov           # Test coverage
npm run lint               # ESLint with auto-fix
npm run build              # Production build
```

### Environment Setup
1. Copy `.env-example` to `.env`
2. Set `GITHUB_TOKEN` for internal library access
3. Set `NODE_ENV=development` for development mode (enables Swagger UI at `/api`)

### Docker Development
```bash
docker build . -t arquetipo-back
docker run -d --env-file .env -p 8080:8080 --memory="300m" --cpus="1.0" arquetipo-back
```

## Dependency Management & Security

### **CRITICAL SECURITY RULES**
1. **NO PUBLIC REPOSITORIES**: Never use public npm, Maven Central, or other internet package repositories
2. **APPROVED SOURCES ONLY**: Only use packages from:
   - **GitHub Packages** (`@banmedica-org` scope)
   - **JFrog Curation Server** (curated and approved packages)
3. **QUARANTINE POLICY**: JFrog has 7-day quarantine for recent releases - plan accordingly
4. **SELF-HOSTED RUNNERS**: All builds (Docker, npm, etc.) MUST use GitHub self-hosted runners

### Internal Libraries
The project uses Banmédica's internal libraries from GitHub Packages:
- `@banmedica-org/banmedica-libs-logger-nest`: Structured logging
- `@banmedica-org/banmedica-libs-oracle-nest`: Oracle DB integration
- `@banmedica-org/banmedica-libs-redis-nest`: Redis operations

These require `GITHUB_TOKEN` for installation and follow specific patterns documented in each module.

### Adding New Dependencies
1. Check if package exists in JFrog Curation Server first
2. If not available, request through proper governance channels
3. Never add direct public npm dependencies to package.json
4. Consider 7-day quarantine period for build timelines

## API Standards

### Versioning
Use URI versioning: `@Controller({ path: 'resource', version: '1' })`

### OpenAPI Documentation
- Add `@ApiTags`, `@ApiOperation`, `@ApiResponse` to all controllers
- Use DTOs with `@ApiProperty` for documentation
- Swagger UI available at `/api` in development mode

### Response Patterns
- Success: Return DTOs directly
- Errors: Use `HttpException` with descriptive messages
- Pagination: Follow the pattern in `environments.pagination`

## Deployment Context

This template is designed for Kubernetes deployment with:
- **GitHub Actions CI/CD** (3 environments: development, staging, production)
- **Self-hosted GitHub Runners** (MANDATORY for all builds)
- Helm charts in `.github/helm/`
- Datadog APM integration
- Health check endpoints for Kubernetes probes
- Environment-specific configurations

### Build Requirements
- All Docker builds MUST use self-hosted runners
- npm install/build MUST use self-hosted runners
- No builds allowed on GitHub-hosted runners for security compliance

### Cache Workaround for Self-Hosted Runners
Since GitHub Actions cache is disabled on self-hosted runners, the internal action `banmedilabs/action-build-nodejs` may fail when trying to use `actions/setup-node` cache. 

**Solution**: Temporarily hide `package-lock.json` during setup to prevent cache detection:
```yaml
# Before the build action
- name: Disable cache detection for self-hosted runners
  run: |
    if [ -f "package-lock.json" ]; then
      mv package-lock.json package-lock.json.bak
    fi

# After the build action  
- name: Restore package-lock.json
  if: always()
  run: |
    if [ -f "package-lock.json.bak" ]; then
      mv package-lock.json.bak package-lock.json
    fi
```

### Common Build Issues & Troubleshooting
- **"Caching ... is not supported"**: Use the package-lock.json workaround above
- **JFrog token expiration**: Verify `JFROG_TOKEN` is current and has proper permissions
- **Dependency quarantine**: New packages may be in 7-day quarantine period in JFrog
- **Network connectivity**: Ensure self-hosted runners can reach JFrog Curation Server

Use `gh cli` to debug workflow failures:
```bash
gh run view <run-id> --repo banmedica-org/tmpl-srv-nodejs
gh run view <run-id> --log-failed --repo banmedica-org/tmpl-srv-nodejs
```