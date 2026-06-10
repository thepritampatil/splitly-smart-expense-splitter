# Splitly Database Migration: H2 to PostgreSQL

## Executive Summary

This document summarizes the migration of Splitly from H2 in-memory database to PostgreSQL as the primary development and production database, while maintaining H2 for testing purposes only.

## 1. Architecture Review

### Before Migration
- Single `application.properties` file configuring H2 as default
- `application-prod.properties` for PostgreSQL production configuration
- Active profile controlled by `SPRING_PROFILE` environment variable (default: dev)
- Dev profile used H2, causing data loss on restart
- No dedicated test profile

### After Migration
- Three distinct profiles: dev (PostgreSQL), prod (PostgreSQL), test (H2)
- Clean separation of concerns with dedicated property files
- Environment variable support for production credentials
- Dev profile now uses PostgreSQL for persistent development data
- Test profile uses H2 for fast, isolated testing

## 2. Current Profile Analysis

### Development Profile (`application-dev.properties`)
- **Database**: PostgreSQL running locally
- **URL**: `jdbc:postgresql://localhost:5432/splitly_db`
- **Credentials**: Username: `postgres`, Password: `postgres` (customizable)
- **Dialect**: `PostgreSQLDialect`
- **DDL Auto**: `update` (creates/updates schema automatically)
- **H2 Console**: Disabled

### Production Profile (`application-prod.properties`)
- **Database**: PostgreSQL via environment variables
- **URL**: `${DATABASE_URL:jdbc:postgresql://localhost:5432/splitly_db}`
- **Credentials**: `${DB_USERNAME:postgres}`, `${DB_PASSWORD:postgres_password}`
- **Dialect**: `PostgreSQLDialect`
- **DDL Auto**: `update`
- **H2 Console**: Disabled

### Test Profile (`application-test.properties`)
- **Database**: H2 in-memory
- **URL**: `jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE`
- **Dialect**: `H2Dialect`
- **DDL Auto**: `create-drop` (clean slate for each test)
- **H2 Console**: Disabled

### Base Configuration (`application.properties`)
- Removed all datasource configuration
- Kept server, JWT, CORS, and logging configuration
- Active profile default: `dev`

## 3. File Change List

### Created Files
1. `backend/src/main/resources/application-dev.properties` - Dev PostgreSQL config
2. `backend/src/test/resources/application-test.properties` - Test H2 config
3. `VALIDATION_CHECKLIST.md` - Comprehensive validation checklist
4. `DATABASE_MIGRATION_SUMMARY.md` - This document

### Modified Files
1. `backend/src/main/resources/application.properties` - Removed H2 config, kept base config
2. `backend/src/main/resources/application-prod.properties` - Updated to match target DB
3. `docker-compose.yml` - Updated service names, credentials, added dev backend service

## 4. Updated Configuration Files

### Key Improvements
1. **Profile Separation**: Clear dev/prod/test separation with no overlap
2. **Environment Variables**: Production credentials fully configurable via env vars
3. **Consistent Naming**: Database name standardized as `splitly_db` across all configs
4. **Security**: Removed hardcoded credentials from version control (except dev defaults)
5. **Docker Alignment**: Docker compose now matches profile configurations

## 5. Migration Plan

### Recommendation: Hibernate DDL-Auto Update
**Why Hibernate over Flyway:**
1. **Simplicity**: Current application uses simple JPA entities without complex migrations
2. **Development Speed**: Automatic schema updates during development
3. **Existing Pattern**: Already used in production profile
4. **Sufficient for Current Needs**: No complex data transformation requirements
5. **Team Familiarity**: Team already understands Hibernate behavior

**When to Consider Flyway:**
- If complex data migrations become necessary
- If stricter version control of schema is required
- If multiple applications share the database
- If audit trail of schema changes is needed

### Migration Steps
1. Backup any critical H2 data (if applicable)
2. Ensure PostgreSQL is running and `splitly_db` database exists
3. Set `SPRING_PROFILE=dev` environment variable
4. Start the application - Hibernate will create schema automatically
5. Verify tables are created correctly
6. Test application functionality

## 6. Rollback Plan

### To Revert to H2:
1. Change `SPRING_PROFILE` environment variable to `test` or modify `application.properties`
2. Ensure no PostgreSQL-specific features are used in code
3. Restart application
4. Note: Data will not migrate between PostgreSQL and H2 (different stores)

### Rollback Safety:
- No destructive changes made to existing code
- All business logic preserved
- Configuration changes are additive and reversible
- Existing H2 dependency remains in test scope

## 7. Windows Startup Commands

### Development Mode
```cmd
set SPRING_PROFILE=dev
mvn spring-boot:run
```

### Production Mode
```cmd
set SPRING_PROFILE=prod
set DATABASE_URL=jdbc:postgresql://localhost:5432/splitly_db
set DB_USERNAME=postgres
set DB_PASSWORD=your_postgres_password
mvn spring-boot:run
```

### Testing Mode
```cmd
set SPRING_PROFILE=test
mvn test
```

## 8. Docker Startup Commands

### Development Stack
```cmd
docker-compose up backend-dev frontend
```
Access backend at: http://localhost:8081
Access frontend at: http://localhost:3000

### Production Stack
```cmd
docker-compose up backend frontend
```
Access backend at: http://localhost:8080
Access frontend at: http://localhost:3000

### Individual Services
```cmd
# Start only PostgreSQL
docker-compose up postgres

# Start backend with specific profile
docker-compose up backend   # Uses prod profile
docker-compose up backend-dev  # Uses dev profile
```

## 9. Validation Checklist

See `VALIDATION_CHECKLIST.md` for comprehensive testing procedures covering:
- Authentication
- Group Management
- Expense Tracking
- Balance Calculations
- Settlement System
- Activity Feed
- Analytics
- Data Persistence
- Edge Cases
- Performance

## Conclusion

The migration successfully transitions Splitly from volatile H2 in-memory storage to persistent PostgreSQL while:
1. Preserving all existing business logic
2. Maintaining JWT authentication unchanged
3. Keeping expense/settlement/balance calculations intact
4. Providing clean profile separation for different environments
5. Enabling Docker support with persistent volumes
6. Maintaining H2 for fast, isolated testing
7. Requiring minimal code changes (configuration only)

The application now survives restarts, providing a much better development and production experience while maintaining testability.