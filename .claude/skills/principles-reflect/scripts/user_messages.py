"""Print the messages the user typed in Claude Code sessions for this repo.

Each message comes with the end of the assistant reply it answered, so a
review or correction can be read in context.

Usage:
    python3 user_messages.py [--since 2026-12-26T00:00] [--context 400] [--session ID]
"""

import argparse
import json
from pathlib import Path

PROJECTS = Path.home() / ".claude" / "projects"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", default=str(Path.cwd()), help="repo folder the sessions ran in")
    parser.add_argument("--since", default="", help="ISO time; only messages after it")
    parser.add_argument("--context", type=int, default=400, help="chars of the previous reply to show")
    parser.add_argument("--session", default="", help="only this session id")
    args = parser.parse_args()

    folder = PROJECTS / project_folder_name(args.repo)
    files = sorted(folder.glob("*.jsonl"), key=lambda f: f.stat().st_mtime)
    if args.session:
        files = [f for f in files if f.stem == args.session]

    for path in files:
        print_session(path, args.since, args.context)


def project_folder_name(repo: str) -> str:
    # Claude Code names the folder after the path, with "/" and "." as "-".
    return repo.replace("/", "-").replace(".", "-")


def print_session(path: Path, since: str, context: int):
    last_reply = ""
    printed_header = False
    for line in path.open():
        entry = json.loads(line)
        kind = entry.get("type")
        if kind == "assistant":
            text = message_text(entry)
            if text:
                last_reply = text
        elif kind == "user" and is_typed_by_human(entry):
            text = message_text(entry)
            if not text or entry.get("timestamp", "") <= since:
                continue
            if not printed_header:
                print(f"\n===== session {path.stem} =====")
                printed_header = True
            print(f"\n--- {entry.get('timestamp', '')[:16]}")
            if last_reply and context:
                print(f"[after reply ending: ...{last_reply[-context:]}]")
            print(f"USER: {text}")


def is_typed_by_human(entry: dict) -> bool:
    origin = entry.get("origin") or {}
    return origin.get("kind") == "human" and not entry.get("isSidechain")


def message_text(entry: dict) -> str:
    content = (entry.get("message") or {}).get("content")
    if isinstance(content, str):
        return content.strip()
    if not isinstance(content, list):
        return ""
    parts = [block.get("text", "") for block in content if block.get("type") == "text"]
    return "\n".join(parts).strip()


if __name__ == "__main__":
    main()
