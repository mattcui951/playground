---
name: db-change
description: Make or review a database change in a Java + JDBC + PostgreSQL codebase - new or changed SQL, DAO/repository code, schema migrations, indexes. Use when the task touches SQL strings, JDBC code, migration files (Flyway or Liquibase), or table design.
argument-hint: "Describe the change, e.g. 'add status column to deal table and filter by it'"
---

# Database change (JDBC + PostgreSQL)

## Step 1: find how this repo does database work (read-only)

- Migrations: look for `db/migration` (Flyway, files like `V12__add_status.sql`) or `db/changelog` (Liquibase). Follow the existing naming and numbering exactly; never edit a migration that has already been released - add a new one.
- Data access: plain JDBC (`PreparedStatement`), Spring `JdbcTemplate`, jOOQ, or JPA. Match the existing style of the nearest DAO.
- Tests: look for Testcontainers, an embedded database, or a shared test schema, and reuse it.

## Step 2: rules for the code

- Always bind parameters (`?` or named parameters). Never build SQL by concatenating values from callers. Identifiers that must be dynamic (sort column) go through an allow-list.
- Close resources with try-with-resources. Keep one transaction per business operation and keep it short; no network calls inside a transaction.
- Use `numeric`/`BigDecimal` for money, never `double`. Use `timestamptz` and `Instant`/`OffsetDateTime` for points in time.
- Read `NULL` deliberately (`rs.getObject(col, Long.class)` rather than `getLong`, which turns `NULL` into 0).
- Select explicit columns, not `SELECT *`.

## Step 3: rules for schema changes on PostgreSQL

- New index on a big or busy table: `CREATE INDEX CONCURRENTLY` (and that statement cannot run inside a transaction - check how the migration tool handles it).
- New column: nullable or with a constant default is cheap; adding `NOT NULL` to existing data needs a backfill first, then the constraint.
- Renames and drops break running code: prefer add → migrate code → drop later, in separate releases.
- Every migration gets a written rollback (a down script or the reverse SQL in the PR description).

## Step 4: prove it

- Run the affected DAO/repository tests (use the `java-build-test` skill if it is installed).
- For a new or changed query on a large table, show the user `EXPLAIN (ANALYZE, BUFFERS)` output from a non-production database, or ask them to run it.
- In your summary, list: migration file names, rollback, indexes added, and any locking risk.
