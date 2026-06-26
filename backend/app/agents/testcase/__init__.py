"""
Testcase Agent Package

本包是一个基于 LangChain 和 LangGraph 构建的测试用例生成智能体，
用于自动分析需求文档并生成专业、全面的测试用例。

主要功能：
    - 通过 MCP (Model Context Protocol) 连接 RAG 检索服务
    - 解析各类需求文档（PDF、Word、图片、TXT 等）
    - 管理测试用例生命周期（创建、更新、批量操作）
    - 导出测试用例为 Excel 等格式
    - 基于 LLM 生成结构化的测试用例
    - 支持多模态输入（图文混合需求）

架构设计：
    - Agent: 工作流编排与用户交互（asynccontextmanager 工厂模式）
    - Skills: 领域知识与最佳实践指导（按需加载）
    - Tools: 原子操作（测试用例管理、文档解析、RAG 检索、Excel 导出）

使用示例：
    >>> from app.agents.testcase import make_agent
    >>> async with make_agent() as agent:
    ...     result = await agent.ainvoke({
    ...         "messages": [{"role": "user", "content": "请分析这份需求文档并生成测试用例"}]
    ...     })
"""
"""
版权所有 (c) 2023-2026 北京慧测信息技术有限公司(但问智能) 保留所有权利。

本代码版权归北京慧测信息技术有限公司(但问智能)所有，仅用于学习交流目的，未经公司商业授权，
不得用于任何商业用途，包括但不限于商业环境部署、售卖或以任何形式进行商业获利。违者必究。

授权商业应用请联系微信：huice666
"""

# pylint: disable  MC8yOmFIVnBZMlhtbjdQcGs2MDZiV0pDV0E9PTowNDI0M2RjYQ==

from app.agents.testcase.agent import make_agent, agent

__all__ = ["make_agent", "agent"]
# fmt: off  MS8yOmFIVnBZMlhtbjdQcGs2MDZiV0pDV0E9PTowNDI0M2RjYQ==
