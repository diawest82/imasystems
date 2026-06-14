"""Database migrations guide"""

# Alembic Database Migrations

Database migrations are managed with Alembic to safely evolve your database schema.

## Quick Start

### Running Migrations

```bash
cd backend

# Create all tables (if starting fresh)
alembic upgrade head

# See current migration status
alembic current

# See all revisions
alembic history
```

### Creating a New Migration

```bash
# Auto-generate migration from model changes
alembic revision --autogenerate -m "Add new_column to patent"

# Manually create migration
alembic revision -m "Manual migration description"
```

This creates a new file in `alembic/versions/` that you can edit.

### Applying Migrations

```bash
# Apply all pending migrations
alembic upgrade head

# Apply specific migration
alembic upgrade 001_initial_migration

# Rollback one migration
alembic downgrade -1

# Rollback to specific revision
alembic downgrade 001_initial_migration
```

## Migration File Structure

Each migration has `upgrade()` and `downgrade()` functions:

```python
def upgrade() -> None:
    """Apply migration"""
    op.create_table(
        'my_table',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('name', sa.String(), nullable=False),
        sa.PrimaryKeyConstraint('id')
    )

def downgrade() -> None:
    """Reverse migration"""
    op.drop_table('my_table')
```

## Common Operations

### Add a Column

```python
def upgrade() -> None:
    op.add_column('patent', sa.Column('category', sa.String(), nullable=True))

def downgrade() -> None:
    op.drop_column('patent', 'category')
```

### Rename a Column

```python
def upgrade() -> None:
    op.alter_column('patent', 'video_url', new_column_name='video_link')

def downgrade() -> None:
    op.alter_column('patent', 'video_link', new_column_name='video_url')
```

### Create an Index

```python
def upgrade() -> None:
    op.create_index('ix_patent_title', 'patent', ['title'])

def downgrade() -> None:
    op.drop_index('ix_patent_title', 'patent')
```

### Create Foreign Key

```python
def upgrade() -> None:
    op.create_foreign_key('fk_patent_admin', 'patent', 'admin_user', 
                          ['admin_id'], ['id'])

def downgrade() -> None:
    op.drop_constraint('fk_patent_admin', 'patent', type_='foreignkey')
```

## Best Practices

1. **Always create downgrade**: Every migration must be reversible
2. **One logical change per migration**: Easier to track and rollback
3. **Test migrations**: Run `upgrade` then `downgrade` locally
4. **Use descriptive names**: `Add user email field` not `Migration 001`
5. **Never modify old migrations**: Create new ones instead
6. **Keep models in sync**: Update SQLAlchemy models with migrations

## Development Workflow

1. **Update model** in `app/database/db.py`
2. **Generate migration**:
   ```bash
   alembic revision --autogenerate -m "Description"
   ```
3. **Review generated migration** in `alembic/versions/`
4. **Test locally**:
   ```bash
   alembic upgrade head  # Apply
   alembic downgrade -1  # Rollback
   alembic upgrade head  # Reapply
   ```
5. **Commit both model and migration** to git

## Production Deployment

Before deploying:
1. Review all pending migrations
2. Test on staging database
3. Backup production database
4. Run migrations during maintenance window
5. Verify application works with new schema

## Current Migrations

### 001_initial_migration
- Creates `admin_user` table
- Creates `patent` table
- Creates `site_config` table
- All tables have timestamps

## Troubleshooting

### "Cant locate revision identified by"
The migration doesn't exist or the revision ID is wrong

### "Target database is not up to date"
Some migrations haven't been applied yet. Run `alembic upgrade head`

### "Error in migration file"
Check the syntax in the migration file and Python errors

## References

- [Alembic Documentation](https://alembic.sqlalchemy.org/)
- [SQLAlchemy Column Types](https://docs.sqlalchemy.org/en/20/core/types.html)
