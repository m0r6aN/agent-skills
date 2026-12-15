"""Build the standalone Audit Suite ZIP from a Git commit."""
import argparse
import io
from pathlib import Path
import re
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parent.parent
SUITE = "plugins/audit-suite/"
LOCAL_ONLY = re.compile(
    r"^(debug/|skills/(?:synced|\.trash|parcel-compiler)/|contributors/parcel-compiler/SKILL\.md$|plugins/\.last_inuse_sweep$|"
    r"(?:plugins/audit-suite|skills/parcel-compiler)\.zip$)|"
    r"/ai-council/references/seats(?:\.md(?:\.bak)?|\.template\.md\.bak)$"
)


def git(*args):
    return subprocess.check_output(["git", "-C", str(ROOT), *args])


def release(commit, output):
    sha = git("rev-parse", "--verify", "--end-of-options", f"{commit}^{{commit}}").decode().strip()
    entries = {}
    for item in git("ls-tree", "-rz", sha).decode().split("\0"):
        if not item:
            continue
        metadata, name = item.split("\t", 1)
        if LOCAL_ONLY.search(name):
            raise ValueError(f"Local-only path tracked in {sha}: {name}")
        if name.startswith(SUITE):
            mode, kind, oid = metadata.split()
            if kind != "blob" or mode not in {"100644", "100755"}:
                raise ValueError(f"Unsupported release entry: {name}")
            entries[name.removeprefix(SUITE)] = oid

    allowlist = git("show", f"{sha}:scripts/audit-suite-release-files.txt").decode().splitlines()
    if len(allowlist) != len(set(allowlist)) or set(allowlist) != entries.keys():
        raise ValueError(f"Audit Suite allowlist differs from {sha}: {sorted(set(allowlist) ^ entries.keys())}")

    source = {name: git("cat-file", "blob", oid) for name, oid in sorted(entries.items())}
    payload = io.BytesIO()
    with zipfile.ZipFile(payload, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for name, content in source.items():
            archive.writestr(zipfile.ZipInfo(name), content, compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(payload) as archive:
        if archive.namelist() != list(source) or any(archive.read(name) != content for name, content in source.items()):
            raise ValueError("Archive entries differ from the release commit")
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_bytes(payload.getvalue())
    print(f"Verified {len(source)} Audit Suite files against {sha}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("commit", help="Release tag or commit")
    parser.add_argument("output", type=Path, help="Output ZIP path")
    args = parser.parse_args()
    release(args.commit, args.output)
