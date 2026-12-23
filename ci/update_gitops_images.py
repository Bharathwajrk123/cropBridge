import argparse
import re
from pathlib import Path
from typing import Any

import yaml


IMAGE_REPOSITORIES = {
    "api": "cropbridge-api",
    "frontend": "cropbridge-frontend",
    "ml-service": "cropbridge-ml-service",
}


def _pod_spec(document: dict[str, Any]) -> dict[str, Any] | None:
    kind = document.get("kind")
    spec = document.get("spec", {})

    if kind == "Pod":
        return spec
    if kind == "CronJob":
        return (
            spec.get("jobTemplate", {})
            .get("spec", {})
            .get("template", {})
            .get("spec")
        )
    return spec.get("template", {}).get("spec")


def _iter_documents(document: Any):
    if isinstance(document, dict):
        yield document
        for item in document.get("items", []):
            yield from _iter_documents(item)


def update_images(manifest_dir: Path, namespace: str, tag: str) -> list[Path]:
    if not re.fullmatch(r"[a-z0-9][a-z0-9._-]{0,62}", namespace):
        raise ValueError("Docker Hub namespace must be a valid single path component")
    if not re.fullmatch(r"[A-Za-z0-9_][A-Za-z0-9_.-]{0,127}", tag):
        raise ValueError("Image tag contains unsupported characters")
    if not manifest_dir.is_dir():
        raise ValueError(f"Manifest directory does not exist: {manifest_dir}")

    paths = sorted(
        path
        for pattern in ("*.yaml", "*.yml")
        for path in manifest_dir.rglob(pattern)
        if not path.is_symlink()
    )
    changed_manifests: dict[Path, tuple[list[Any], str]] = {}
    found: set[str] = set()

    for path in paths:
        original = path.read_text(encoding="utf-8")
        documents = list(yaml.safe_load_all(original))
        changed = False

        for root_document in documents:
            for document in _iter_documents(root_document):
                pod_spec = _pod_spec(document)
                if not pod_spec:
                    continue
                for container in pod_spec.get("containers", []):
                    name = container.get("name")
                    if name not in IMAGE_REPOSITORIES:
                        continue
                    container["image"] = (
                        f"{namespace}/{IMAGE_REPOSITORIES[name]}:{tag}"
                    )
                    found.add(name)
                    changed = True

        if changed:
            changed_manifests[path] = (
                documents,
                original.lstrip().startswith("---"),
            )

    missing = set(IMAGE_REPOSITORIES) - found
    if missing:
        raise ValueError(
            "No matching workload containers found for: "
            + ", ".join(sorted(missing))
        )

    updated: list[Path] = []
    for path, (documents, explicit_start) in changed_manifests.items():
        path.write_text(
            yaml.safe_dump_all(
                documents,
                sort_keys=False,
                explicit_start=explicit_start,
            ),
            encoding="utf-8",
            newline="\n",
        )
        updated.append(path)
    return updated


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest-dir", type=Path, required=True)
    parser.add_argument("--namespace", required=True)
    parser.add_argument("--tag", required=True)
    args = parser.parse_args()

    try:
        updated = update_images(args.manifest_dir, args.namespace, args.tag)
    except ValueError as error:
        parser.error(str(error))

    print(f"Updated {len(updated)} Kubernetes manifest file(s).")


if __name__ == "__main__":
    main()
