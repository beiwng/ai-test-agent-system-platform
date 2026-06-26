"""
测试管理系统 - 主应用包

基于 BrowserStack Test Management API 设计的专业软件测试管理系统
使用 FastAPI + PostgreSQL + MongoDB 技术栈
"""
"""
版权所有 (c) 2023-2026 北京慧测信息技术有限公司(但问智能) 保留所有权利。

本代码版权归北京慧测信息技术有限公司(但问智能)所有，仅用于学习交流目的，未经公司商业授权，
不得用于任何商业用途，包括但不限于商业环境部署、售卖或以任何形式进行商业获利。违者必究。

授权商业应用请联系微信：huice666
"""

from pathlib import Path
from dotenv import load_dotenv
# pragma: no cover  MC8yOmFIVnBZMlhtbjdQcGs2MDZUM0F6Wnc9PTowZTM1ZTM4NQ==

# 加载项目根目录的 .env（与 start_server_postgres.py 共用）
_env_file = Path(__file__).resolve().parent.parent.parent / ".env"
if _env_file.exists():
    load_dotenv(_env_file)

__version__ = "1.0.0"
__author__ = "Test Management Team"

# type: ignore  MS8yOmFIVnBZMlhtbjdQcGs2MDZUM0F6Wnc9PTowZTM1ZTM4NQ==
