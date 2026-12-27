import { describe, expect, it } from "vitest";
import {
  ASSET_PIPELINE_MCP_CAPABILITY,
  ASSET_SCREENSHOT_KINDS,
  ASSET_PROMOTION_OUTCOMES,
  UNIFIED_ASSET_PIPELINE_FEATURE_FLAG_ID,
  assertAssetId,
  assertAssetVersion,
  assertImmutableAssetVersion,
  createAssetFileDescriptor,
  createAssetJobRecord,
  createAssetManifest,
  createAssetPromotionRecord,
  createAssetReviewReport,
  createStandardScreenshotPlan,
  isAssetId,
  isAssetJobState,
  isAssetPromotionOutcome,
  isAssetSourceAdapter,
  normalizeAssetId,
} from "../src/index.js";

describe("asset contracts", () => {
  it("normalizes and validates asset ids", () => {
    expect(normalizeAssetId(" Eames Lounge Chair Ottoman ")).toBe("eames-lounge-chair-ottoman");
    expect(isAssetId("eames-lounge-chair-ottoman")).toBe(true);
    expect(isAssetId("Eames Lounge Chair")).toBe(false);
    expect(assertAssetId("eames-lounge-chair-ottoman")).toBe("eames-lounge-chair-ottoman");
    expect(() => assertAssetId("Eames Lounge Chair")).toThrow(/kebab-case/);
    expect(assertAssetVersion("2026.05.27-abc123")).toBe("2026.05.27-abc123");
    expect(() => assertAssetVersion("")).toThrow(/version/);
    expect(isAssetSourceAdapter("ai-generate")).toBe(true);
    expect(isAssetSourceAdapter("manual-upload")).toBe(false);
    expect(isAssetJobState("processing")).toBe(true);
    expect(isAssetPromotionOutcome("promoted")).toBe(true);
    expect(isAssetPromotionOutcome("deleted")).toBe(false);
  });

  it("distinguishes legacy workflow labels from immutable exact versions", () => {
    expect(assertAssetVersion("latest")).toBe("latest");
    expect(assertAssetVersion("1.x")).toBe("1.x");
    expect(assertImmutableAssetVersion("1")).toBe("1");
    expect(assertImmutableAssetVersion("v1")).toBe("v1");
    expect(assertImmutableAssetVersion("2026.07.13-a1")).toBe("2026.07.13-a1");
    expect(assertImmutableAssetVersion("build-x")).toBe("build-x");

    for (const version of [
      "latest",
      "CURRENT",
      "Stable",
      "preview",
      "DEFAULT",
      "production",
      "Canary",
      "next",
      "HEAD",
      "main",
      "1.x",
      "1.x.preview",
      "vX",
      "v2.X",
      "1.*",
      "^1.2.3",
      ">=1.2.3",
      "1.2.3 || 2.0.0",
      "https://assets.example.invalid/version/1.0.0",
      "mcp://models/catalog/version",
    ]) {
      expect(() => assertImmutableAssetVersion(version)).toThrow(
        "Immutable asset version must be an exact token up to 128 characters; mutable aliases, ranges, wildcards, and URLs are not allowed.",
      );
    }

    let error: unknown;
    try {
      assertImmutableAssetVersion("x".repeat(10_000));
    } catch (cause) {
      error = cause;
    }
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message.length).toBeLessThan(160);
  });

  it("creates immutable asset manifests", () => {
    const manifest = createAssetManifest({
      assetId: "eames-lounge-chair-ottoman",
      version: "2026.05.27-abc123",
      entrypoint: "model.gltf",
      sourceAdapter: "local-import",
      createdAt: "2026-05-27T00:00:00.000Z",
      files: [
        createAssetFileDescriptor({
          path: "model.gltf",
          byteLength: 128,
          sha256: "a".repeat(64),
          contentType: "model/gltf+json",
          role: "model",
        }),
      ],
    });

    expect(manifest.files).toHaveLength(1);
    expect(Object.isFrozen(manifest)).toBe(true);
    expect(Object.isFrozen(manifest.files)).toBe(true);
  });

  it("rejects invalid asset manifest inputs", () => {
    const validFile = {
      path: "model.gltf",
      byteLength: 128,
      sha256: "a".repeat(64),
      contentType: "model/gltf+json",
      role: "model" as const,
    };

    expect(() => createAssetFileDescriptor({ ...validFile, path: "../model.gltf" })).toThrow(/path/);
    expect(() => createAssetFileDescriptor({ ...validFile, byteLength: -1 })).toThrow(/byteLength/);
    expect(() => createAssetFileDescriptor({ ...validFile, sha256: "bad" })).toThrow(/sha256/);
    expect(() =>
      createAssetManifest({
        assetId: "eames-lounge-chair-ottoman",
        version: "2026.05.27-abc123",
        entrypoint: "../model.gltf",
        sourceAdapter: "local-import",
        createdAt: "2026-05-27T00:00:00.000Z",
        files: [validFile],
      })
    ).toThrow(/entrypoint/);
    expect(() =>
      createAssetManifest({
        assetId: "eames-lounge-chair-ottoman",
        version: "2026.05.27-abc123",
        entrypoint: "model.gltf",
        sourceAdapter: "manual-upload" as "local-import",
        createdAt: "2026-05-27T00:00:00.000Z",
        files: [validFile],
      })
    ).toThrow(/sourceAdapter/);
  });

  it("creates the standard screenshot review pack", () => {
    const plan = createStandardScreenshotPlan();
    expect(plan.map((item) => item.kind)).toEqual(ASSET_SCREENSHOT_KINDS);
    expect(plan[0]?.width).toBe(1600);
  });

  it.each([
    [1, 1],
    [1200, 800],
    [Number.MAX_SAFE_INTEGER, 1],
    [1, Number.MAX_SAFE_INTEGER],
  ])("preserves the immutable screenshot plan at %i by %i pixels", (width, height) => {
    const plan = createStandardScreenshotPlan(width, height);
    expect(plan).toHaveLength(12);
    expect(Object.isFrozen(plan)).toBe(true);
    expect(plan.every(Object.isFrozen)).toBe(true);
    expect(plan).toEqual(ASSET_SCREENSHOT_KINDS.map((kind) => ({
      kind,
      label: kind.replace(/-/gu, " "),
      width,
      height,
    })));
  });

  it("defaults each screenshot dimension independently", () => {
    expect(createStandardScreenshotPlan()).toEqual(createStandardScreenshotPlan(1600, 1000));
    expect(createStandardScreenshotPlan(undefined, 720)).toEqual(createStandardScreenshotPlan(1600, 720));
    expect(createStandardScreenshotPlan(1920)).toEqual(createStandardScreenshotPlan(1920, 1000));
  });

  it.each([0, -1, 0.5, NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER + 1])(
    "rejects invalid pixel count %s on either axis",
    (invalid) => {
      expect(() => createStandardScreenshotPlan(invalid, 800)).toThrow(RangeError);
      expect(() => createStandardScreenshotPlan(1200, invalid)).toThrow(RangeError);
    }
  );

  it("creates immutable asset job records", () => {
    const job = createAssetJobRecord({
      jobId: "assetjob.eames-chair.intake",
      assetId: "eames-lounge-chair-ottoman",
      version: "2026.05.27-abc123",
      state: "processing",
      sourceAdapter: "local-import",
      requestedAt: "2026-05-27T00:00:00.000Z",
      requestedBy: "system:seed-import",
      featureFlagId: UNIFIED_ASSET_PIPELINE_FEATURE_FLAG_ID,
      requiredCapability: ASSET_PIPELINE_MCP_CAPABILITY,
    });

    expect(Object.isFrozen(job)).toBe(true);
    expect(job.state).toBe("processing");
    expect(job.featureFlagId).toBe(UNIFIED_ASSET_PIPELINE_FEATURE_FLAG_ID);
    expect(() =>
      createAssetJobRecord({
        ...job,
        state: "manual-review" as "processing",
      })
    ).toThrow(/state/);
  });

  it("creates immutable review reports", () => {
    const report = createAssetReviewReport({
      assetId: "eames-lounge-chair-ottoman",
      version: "2026.05.27-abc123",
      passed: false,
      reviewedAt: "2026-05-27T00:00:00.000Z",
      findings: [
        {
          severity: "blocking",
          code: "texture.missing",
          message: "Missing texture reference.",
          artifactPath: "screenshots/material-closeup.png",
        },
      ],
    });

    expect(Object.isFrozen(report)).toBe(true);
    expect(Object.isFrozen(report.findings)).toBe(true);
    expect(report.findings[0]?.severity).toBe("blocking");
    expect(() =>
      createAssetReviewReport({
        assetId: "Eames Lounge Chair",
        version: "2026.05.27-abc123",
        passed: true,
        reviewedAt: "2026-05-27T00:00:00.000Z",
        findings: [],
      })
    ).toThrow(/kebab-case/);
  });

  it("creates immutable promotion records with manifest and review evidence", () => {
    const manifest = createAssetManifest({
      assetId: "eames-lounge-chair-ottoman",
      version: "2026.05.27-abc123",
      entrypoint: "runtime/model.glb",
      sourceAdapter: "local-import",
      createdAt: "2026-05-27T00:00:00.000Z",
      files: [
        createAssetFileDescriptor({
          path: "runtime/model.glb",
          byteLength: 256,
          sha256: "b".repeat(64),
          contentType: "model/gltf-binary",
          role: "model",
        }),
      ],
    });
    const reviewReport = createAssetReviewReport({
      assetId: "eames-lounge-chair-ottoman",
      version: "2026.05.27-abc123",
      passed: true,
      reviewedAt: "2026-05-27T00:00:00.000Z",
      findings: [],
    });

    const record = createAssetPromotionRecord({
      promotionId: "promotion.eames-chair.v20260527",
      jobId: "assetjob.eames-chair.intake",
      assetId: "eames-lounge-chair-ottoman",
      version: "2026.05.27-abc123",
      sourceAdapter: "local-import",
      outcome: ASSET_PROMOTION_OUTCOMES[0],
      manifest,
      reviewReport,
      approvedBy: "reviewer:art-direction",
      approvedAt: "2026-05-27T00:05:00.000Z",
      promotedAt: "2026-05-27T00:06:00.000Z",
      runtimeChannel: "runtime-public",
      runtimeManifestUri: "https://cdn.plasius.co.uk/assets/eames-lounge-chair-ottoman/2026.05.27-abc123/manifest.json",
    });

    expect(Object.isFrozen(record)).toBe(true);
    expect(Object.isFrozen(record.manifest)).toBe(true);
    expect(Object.isFrozen(record.reviewReport)).toBe(true);
    expect(record.outcome).toBe("promoted");
    expect(() =>
      createAssetPromotionRecord({
        ...record,
        version: "2026.05.27-other",
      })
    ).toThrow(/manifest must match/);
  });

  it("rejects invalid asset job and promotion record inputs", () => {
    const manifest = createAssetManifest({
      assetId: "eames-lounge-chair-ottoman",
      version: "2026.05.27-abc123",
      entrypoint: "runtime/model.glb",
      sourceAdapter: "local-import",
      createdAt: "2026-05-27T00:00:00.000Z",
      files: [
        createAssetFileDescriptor({
          path: "runtime/model.glb",
          byteLength: 256,
          sha256: "c".repeat(64),
          contentType: "model/gltf-binary",
          role: "model",
        }),
      ],
    });
    const reviewReport = createAssetReviewReport({
      assetId: "eames-lounge-chair-ottoman",
      version: "2026.05.27-abc123",
      passed: true,
      reviewedAt: "2026-05-27T00:00:00.000Z",
      findings: [],
    });

    expect(() =>
      createAssetJobRecord({
        jobId: "bad job id",
        assetId: "eames-lounge-chair-ottoman",
        version: "2026.05.27-abc123",
        state: "processing",
        sourceAdapter: "local-import",
        requestedAt: "2026-05-27T00:00:00.000Z",
        requestedBy: "system:seed-import",
        featureFlagId: UNIFIED_ASSET_PIPELINE_FEATURE_FLAG_ID,
      })
    ).toThrow(/job id/);

    expect(() =>
      createAssetJobRecord({
        jobId: "assetjob.eames-chair.intake",
        assetId: "eames-lounge-chair-ottoman",
        version: "2026.05.27-abc123",
        state: "processing",
        sourceAdapter: "manual-upload" as "local-import",
        requestedAt: "2026-05-27T00:00:00.000Z",
        requestedBy: "system:seed-import",
        featureFlagId: UNIFIED_ASSET_PIPELINE_FEATURE_FLAG_ID,
      })
    ).toThrow(/sourceAdapter/);

    expect(() =>
      createAssetJobRecord({
        jobId: "assetjob.eames-chair.intake",
        assetId: "eames-lounge-chair-ottoman",
        version: "2026.05.27-abc123",
        state: "processing",
        sourceAdapter: "local-import",
        requestedAt: "2026-05-27T00:00:00.000Z",
        requestedBy: "",
        featureFlagId: UNIFIED_ASSET_PIPELINE_FEATURE_FLAG_ID,
      })
    ).toThrow(/requestedBy/);

    expect(() =>
      createAssetPromotionRecord({
        promotionId: "promotion.eames-chair.v20260527",
        jobId: "assetjob.eames-chair.intake",
        assetId: "eames-lounge-chair-ottoman",
        version: "2026.05.27-abc123",
        sourceAdapter: "manual-upload" as "local-import",
        outcome: "promoted",
        manifest,
        reviewReport,
        approvedBy: "reviewer:art-direction",
        approvedAt: "2026-05-27T00:05:00.000Z",
        promotedAt: "2026-05-27T00:06:00.000Z",
        runtimeChannel: "runtime-public",
        runtimeManifestUri: "https://cdn.plasius.co.uk/assets/eames-lounge-chair-ottoman/2026.05.27-abc123/manifest.json",
      })
    ).toThrow(/sourceAdapter/);

    expect(() =>
      createAssetPromotionRecord({
        promotionId: "promotion.eames-chair.v20260527",
        jobId: "assetjob.eames-chair.intake",
        assetId: "eames-lounge-chair-ottoman",
        version: "2026.05.27-abc123",
        sourceAdapter: "local-import",
        outcome: "deleted" as "promoted",
        manifest,
        reviewReport,
        approvedBy: "reviewer:art-direction",
        approvedAt: "2026-05-27T00:05:00.000Z",
        promotedAt: "2026-05-27T00:06:00.000Z",
        runtimeChannel: "runtime-public",
        runtimeManifestUri: "https://cdn.plasius.co.uk/assets/eames-lounge-chair-ottoman/2026.05.27-abc123/manifest.json",
      })
    ).toThrow(/outcome/);

    expect(() =>
      createAssetPromotionRecord({
        promotionId: "promotion.eames-chair.v20260527",
        jobId: "assetjob.eames-chair.intake",
        assetId: "eames-lounge-chair-ottoman",
        version: "2026.05.27-abc123",
        sourceAdapter: "local-import",
        outcome: "promoted",
        manifest,
        reviewReport: {
          ...reviewReport,
          version: "2026.05.27-other",
        },
        approvedBy: "reviewer:art-direction",
        approvedAt: "2026-05-27T00:05:00.000Z",
        promotedAt: "2026-05-27T00:06:00.000Z",
        runtimeChannel: "runtime-public",
        runtimeManifestUri: "https://cdn.plasius.co.uk/assets/eames-lounge-chair-ottoman/2026.05.27-abc123/manifest.json",
      })
    ).toThrow(/reviewReport must match/);

    expect(() =>
      createAssetPromotionRecord({
        promotionId: "promotion.eames-chair.v20260527",
        jobId: "assetjob.eames-chair.intake",
        assetId: "eames-lounge-chair-ottoman",
        version: "2026.05.27-abc123",
        sourceAdapter: "local-import",
        outcome: "rolled-back",
        manifest,
        reviewReport,
        approvedBy: "",
        approvedAt: "2026-05-27T00:05:00.000Z",
        promotedAt: "2026-05-27T00:06:00.000Z",
        runtimeChannel: "runtime-public",
        runtimeManifestUri: "https://cdn.plasius.co.uk/assets/eames-lounge-chair-ottoman/2026.05.27-abc123/manifest.json",
        rollbackOfVersion: "bad version value with spaces",
      })
    ).toThrow(/approvedBy/);

    expect(() =>
      createAssetPromotionRecord({
        promotionId: "promotion.eames-chair.v20260527",
        jobId: "assetjob.eames-chair.intake",
        assetId: "eames-lounge-chair-ottoman",
        version: "2026.05.27-abc123",
        sourceAdapter: "local-import",
        outcome: "rolled-back",
        manifest,
        reviewReport,
        approvedBy: "reviewer:art-direction",
        approvedAt: "2026-05-27T00:05:00.000Z",
        promotedAt: "2026-05-27T00:06:00.000Z",
        runtimeChannel: "runtime-public",
        runtimeManifestUri: "https://cdn.plasius.co.uk/assets/eames-lounge-chair-ottoman/2026.05.27-abc123/manifest.json",
        rollbackOfVersion: "bad version value with spaces",
      })
    ).toThrow(/Asset version/);
  });
});
