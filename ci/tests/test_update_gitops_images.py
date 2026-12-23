from pathlib import Path

import pytest
import yaml

from ci.update_gitops_images import update_images


def _deployment(name: str) -> dict:
    return {
        "apiVersion": "apps/v1",
        "kind": "Deployment",
        "metadata": {"name": name},
        "spec": {
            "template": {
                "spec": {
                    "containers": [{"name": name, "image": "old/image:old"}]
                }
            }
        },
    }


def test_updates_only_cropbridge_container_images(tmp_path: Path):
    manifest = tmp_path / "deployments.yaml"
    documents = [
        _deployment("api"),
        _deployment("frontend"),
        _deployment("ml-service"),
        _deployment("mongo"),
    ]
    manifest.write_text(yaml.safe_dump_all(documents, sort_keys=False))

    updated = update_images(tmp_path, "cropbridgeuser", "abcdef123456")

    result = list(yaml.safe_load_all(manifest.read_text()))
    images = {
        document["metadata"]["name"]: document["spec"]["template"]["spec"][
            "containers"
        ][0]["image"]
        for document in result
    }
    assert updated == [manifest]
    assert images["api"] == "cropbridgeuser/cropbridge-api:abcdef123456"
    assert images["frontend"] == "cropbridgeuser/cropbridge-frontend:abcdef123456"
    assert images["ml-service"] == (
        "cropbridgeuser/cropbridge-ml-service:abcdef123456"
    )
    assert images["mongo"] == "old/image:old"


def test_rejects_manifests_missing_an_application_service(tmp_path: Path):
    manifest = tmp_path / "api.yaml"
    original = yaml.safe_dump(_deployment("api"))
    manifest.write_text(original)

    with pytest.raises(ValueError, match="frontend, ml-service"):
        update_images(tmp_path, "cropbridgeuser", "abcdef123456")
    assert manifest.read_text() == original


def test_rejects_invalid_dockerhub_namespace(tmp_path: Path):
    with pytest.raises(ValueError, match="namespace"):
        update_images(tmp_path, "owner/repository", "abcdef123456")
