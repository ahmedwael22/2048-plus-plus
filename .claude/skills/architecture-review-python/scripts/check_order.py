"""Find module-level public functions that come after a private one.

The repo rule is "most public first": entry points, then what they call,
with _private helpers last. Class methods are checked the same way.

Usage: python3 check_order.py <folder> [--include-tests]
"""

import ast
import sys
from pathlib import Path


def main():
    folder = Path(sys.argv[1] if len(sys.argv) > 1 else "app")
    include_tests = "--include-tests" in sys.argv
    problems = []
    for path in sorted(folder.rglob("*.py")):
        if "tests" in path.parts and not include_tests:
            continue
        tree = ast.parse(path.read_text())
        problems += check_body(path, "module", tree.body)
        for node in tree.body:
            if isinstance(node, ast.ClassDef):
                problems += check_body(path, f"class {node.name}", node.body)
    print("\n".join(problems) or "Order OK: no public function after a private one.")


def check_body(path: Path, where: str, body: list) -> list:
    problems = []
    first_private = None
    for node in body:
        if not isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            continue
        # Dunder methods like __init__ count as public.
        is_private = node.name.startswith("_") and not node.name.endswith("__")
        if is_private:
            first_private = first_private or node.name
        elif first_private:
            problems.append(f"{path}:{node.lineno} ({where}): {node.name} after private {first_private}")
    return problems


if __name__ == "__main__":
    main()
