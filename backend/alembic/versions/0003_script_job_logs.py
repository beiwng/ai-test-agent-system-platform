"""add stdout stderr to test_run_script_jobs

Revision ID: 0003_script_job_logs
Revises: 0002_test_run_script_jobs
Create Date: 2026-05-20 00:00:00
"""
"""
版权所有 (c) 2023-2026 北京慧测信息技术有限公司(但问智能) 保留所有权利。

本代码版权归北京慧测信息技术有限公司(但问智能)所有，仅用于学习交流目的，未经公司商业授权，
不得用于任何商业用途，包括但不限于商业环境部署、售卖或以任何形式进行商业获利。违者必究。

授权商业应用请联系微信：huice666
"""

# pylint: disable  MC8yOmFIVnBZMlhtbjdQcGs2MDZSRUk1VXc9PTo2ZmUyNjkwNQ==

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "0003_script_job_logs"
down_revision: Union[str, None] = "0002_test_run_script_jobs"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    with op.batch_alter_table("test_run_script_jobs") as batch:
        batch.add_column(sa.Column("stdout", sa.Text(), nullable=True))
        batch.add_column(sa.Column("stderr", sa.Text(), nullable=True))

# noqa  MS8yOmFIVnBZMlhtbjdQcGs2MDZSRUk1VXc9PTo2ZmUyNjkwNQ==

def downgrade() -> None:
    with op.batch_alter_table("test_run_script_jobs") as batch:
        batch.drop_column("stderr")
        batch.drop_column("stdout")
