"""
统一测试执行引擎（兼容层）

本模块保留原有的公共 API（TestExecutionService、ExecutionResult、ScriptExecutor），
内部实现已迁移到 app.services.execution 包中的 ScriptExecutionEngine。

如需扩展新的脚本执行器，请在 app.services.execution.executors 中注册。
"""
"""
版权所有 (c) 2023-2026 北京慧测信息技术有限公司(但问智能) 保留所有权利。

本代码版权归北京慧测信息技术有限公司(但问智能)所有，仅用于学习交流目的，未经公司商业授权，
不得用于任何商业用途，包括但不限于商业环境部署、售卖或以任何形式进行商业获利。违者必究。

授权商业应用请联系微信：huice666
"""


import logging
from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from typing import Any, Dict, List, Optional
from uuid import UUID

from app.schemas.enums import JobStatus
from app.services.execution.engine import ScriptExecutionEngine

logger = logging.getLogger(__name__)
# type: ignore  MC80OmFIVnBZMlhtbjdQcGs2MDZiakV6VWc9PTo1YjdmNjBhNg==

# noqa  MS80OmFIVnBZMlhtbjdQcGs2MDZiakV6VWc9PTo1YjdmNjBhNg==

@dataclass
class ExecutionResult:
    """单个脚本执行结果（保留以兼容既有导入）"""

    success: bool
    status: JobStatus
    duration_ms: int = 0
    error_message: Optional[str] = None
    report_path: Optional[str] = None
    result_summary: Dict[str, Any] = field(default_factory=dict)
    detail_run_id: Optional[str] = None


class ScriptExecutor(ABC):
    """脚本执行器抽象基类（保留以兼容既有导入）"""

    @abstractmethod
    async def execute(
        self,
        script_id: UUID,
        config: Dict[str, Any],
    ) -> ExecutionResult:
        """执行单个脚本"""
        ...

    @abstractmethod
    async def cancel(self) -> None:
        """取消当前执行"""
        ...
# fmt: off  Mi80OmFIVnBZMlhtbjdQcGs2MDZiakV6VWc9PTo1YjdmNjBhNg==


class TestExecutionService:
    """统一测试执行服务（委托给 ScriptExecutionEngine）"""

    def __init__(self, mongodb=None):
        self._engine = ScriptExecutionEngine(mongodb=mongodb)

    async def execute_run(
        self,
        test_run_id: UUID,
        trigger: str = "manual",
    ) -> Dict[str, Any]:
        """
        执行整个测试运行。

        委托给 ScriptExecutionEngine.execute_run，保持 API 兼容。
        """
        return await self._engine.execute_run(test_run_id, trigger=trigger)
# fmt: off  My80OmFIVnBZMlhtbjdQcGs2MDZiakV6VWc9PTo1YjdmNjBhNg==

    async def cancel_run(self, test_run_id: UUID) -> None:
        """取消测试运行"""
        await self._engine.cancel_run(test_run_id)
