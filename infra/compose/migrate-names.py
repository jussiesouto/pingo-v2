#!/usr/bin/env python3
"""Migrate an existing Compose installation without evaluating its environment file."""
import argparse
import os
from pathlib import Path
import re
import stat
import tempfile

ASSIGNMENT = re.compile(r'^([ \t]*(?:export[ \t]+)?)([A-Za-z_][A-Za-z_0-9]*)([ \t]*=)(.*)$', re.S)
OLD_NAME = re.compile(r'(?<![A-Z0-9])RAKAZO(?=_)')
PROJECT = re.compile(r'[a-z0-9][a-z0-9_-]*')
REFERENCE = re.compile(r'\$(\{?)([A-Za-z_][A-Za-z_0-9]*)')


def migrate_value(value, quote=None):
    """Only substitute expandable references, preserving comments, literals and newlines."""
    i = 0
    result = []
    while i < len(value):
        char = value[i]
        if char == "\\" or (quote != "'" and value.startswith("$$", i)):
            result.append(value[i:i + 2])
            i += 2
            continue
        if not quote and char == "#" and (i == 0 or value[i - 1].isspace()):
            result.append(value[i:])
            break
        if char == quote:
            quote = None
        elif not quote and char in ("'", '"') and not value[:i].strip():
            quote = char
        elif char == "$" and quote != "'":
            reference = REFERENCE.match(value, i)
            if reference:
                result.append("$" + reference[1] + OLD_NAME.sub("PINGO", reference[2]))
                i = reference.end()
                continue
        result.append(char)
        i += 1
    return "".join(result), quote


def end_quote(text, quote=None):
    """Track physical newlines inside a quoted dotenv value without expanding it."""
    escaped = False
    for char in text:
        if escaped:
            escaped = False
        elif char == "\\":
            escaped = True
        elif char == quote:
            quote = None
        elif quote is None:
            if char in ["'", '"']:
                quote = char
            elif char == '#':
                break
    return quote


def migrate(source, project):
    entries = []
    existing = {}
    quote = None
    for line in source.splitlines(keepends=True):
        match = ASSIGNMENT.fullmatch(line) if not quote else None
        if match:
            name, value = match.group(2), match.group(4)
            existing.setdefault(name, []).append(value)
            value, quote = migrate_value(value)
        elif quote:
            line, quote = migrate_value(line, quote)
        entries.append((line, match, value if match else None))
    if quote:
        raise ValueError("An unterminated quoted value requires manual review.")
    has_old_keys = any(OLD_NAME.search(key) for key in existing)
    if not has_old_keys and ("PINGO_STORAGE_NAMESPACE" in existing or not project):
        return source
    if not project and "COMPOSE_PROJECT_NAME" not in existing:
        raise ValueError("Supply the existing Compose project with --compose-project before migrating.")
    newline = "\r\n" if "\r\n" in source else "\n"
    result = []
    for line, match, value in entries:
        if not match:
            result.append(line)
            continue
        name = match.group(2)
        target = OLD_NAME.sub("PINGO", name)
        if target != name:
            if target in existing:
                if existing[target] != existing[name] or len(existing[name]) != 1 or end_quote(value):
                    raise ValueError(f"{name} and {target} conflict. Resolve them before migrating.")
                continue
        result.append(match.group(1) + target + match.group(3) + value)
    output = "".join(result)
    if output and not output.endswith(("\n", "\r")):
        output += newline
    # Defaults on a first install refer to new resources. An upgraded installation
    # keeps the actual database, operator login and Docker volumes it already owns.
    for key, value in (("PINGO_STORAGE_NAMESPACE", "rakazo"), ("COMPOSE_PROJECT_NAME", project), ("POSTGRES_USER", "rakazo"), ("POSTGRES_DB", "rakazo")):
        if value and key not in existing:
            output += key + "=" + value + newline
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("env_file", type=Path)
    parser.add_argument("--compose-project", help="Existing Docker Compose project (from docker compose ls)")
    parser.add_argument("--check", action="store_true", help="Report whether a migration is needed without saving")
    args = parser.parse_args()
    file = args.env_file
    if args.compose_project is not None and not PROJECT.fullmatch(args.compose_project):
        parser.error("Invalid Compose project name")
    if file.is_symlink() or not file.is_file():
        parser.error("Expected an existing regular environment file")
    original = file.read_bytes()
    try:
        updated = migrate(original.decode("utf-8"), args.compose_project).encode("utf-8")
    except (UnicodeError, ValueError) as error:
        parser.exit(1, str(error) + "\n")
    if updated == original:
        print("Settings already use Pingo names.")
        return
    if args.check:
        print("Settings need migration.")
        return
    metadata = file.stat()
    fd, temporary = tempfile.mkstemp(dir=file.parent, prefix=".pingo-env-")
    try:
        with os.fdopen(fd, "wb") as stream:
            if os.geteuid() == 0:
                os.fchown(stream.fileno(), metadata.st_uid, metadata.st_gid)
            os.fchmod(stream.fileno(), stat.S_IMODE(metadata.st_mode) & 0o600)
            stream.write(updated)
            stream.flush()
            os.fsync(stream.fileno())
        if file.read_bytes() != original:
            parser.exit(1, "The environment file changed. Retry with the updated file.\n")
        os.replace(temporary, file)
    finally:
        if os.path.exists(temporary):
            os.unlink(temporary)
    print("Pingo settings migrated.")


if __name__ == "__main__":
    main()
