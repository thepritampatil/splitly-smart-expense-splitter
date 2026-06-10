# Splitly Database Migration Validation Checklist

## Prerequisites
- [ ] PostgreSQL 18 installed and running locally
- [ ] Database `splitly_db` created
- [ ] Maven installed
- [ ] Java 21 installed

## Migration Steps Verification
- [ ] Application starts successfully with `SPRING_PROFILE=dev`
- [ ] Application starts successfully with `SPRING_PROFILE=prod`
- [ ] Tests pass with `SPRING_PROFILE=test`
- [ ] Docker containers start correctly
- [ ] Database schema created automatically via Hibernate

## Core Functionality Tests

### Authentication
- [ ] User registration works correctly
- [ ] User login generates valid JWT token
- [ ] Protected endpoints require authentication
- [ ] Token validation works correctly

### Group Management
- [ ] Create new group succeeds
- [ ] Retrieve group list works
- [ ] Update group information works
- [ ] Delete group works (if implemented)

### Expense Tracking
- [ ] Create expense with equal split works
- [ ] Create expense with exact split works
- [ ] Create expense with percentage split works
- [ ] Retrieve expense list works
- [ ] Update expense works
- [ ] Delete expense works

### Balance Calculations
- [ ] User balance calculation is correct
- [ ] Group balance calculation is correct
- [ ] "To receive" amount is accurate
- [ ] "I owe" amount is accurate
- [ ] Net balance calculation is correct

### Settlement System
- [ ] Settlement suggestions are generated correctly
- [ ] Debt optimization reduces transaction count
- [ ] Settlement confirmation works
- [ ] Settlement history is tracked

### Activity Feed
- [ ] Activities are logged for key actions
- [ ] Activity retrieval works correctly
- [ ] Activity types are correctly categorized

### Analytics
- [ ] Dashboard shows correct aggregated data
- [ ] Group overview shows correct group-specific data
- [ ] Charts render correctly with real data

## Data Persistence Tests
- [ ] Data survives backend restart
- [ ] Data survives container restart (Docker)
- [ ] Data survives system reboot
- [ ] No data loss during normal operation

## Edge Cases
- [ ] Concurrent expense creation works
- [ ] Large numbers of groups/members work
- [ ] Special characters in descriptions work
- [ ] Very large expense amounts work
- [ ] Zero-value expenses handled correctly

## Performance Tests
- [ ] Application startup time < 10 seconds
- [ ] API response times < 500ms for basic operations
- [ ] Memory usage stabilizes after startup
- [ ] No memory leaks detected

## Cleanup
- [ ] H2 dependencies remain only in test scope
- [ ] PostgreSQL dependency is in runtime scope
- [ ] No unnecessary dependencies added
- [ ] Configuration files are properly organized

## Rollback Verification
- [ ] Can revert to H2 by changing SPRING_PROFILE
- [ ] All data preserved when switching profiles (if applicable)
- [ ] Application functions correctly with H2 after PostgreSQL use