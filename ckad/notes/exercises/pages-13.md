[All PDFs](pages.md) · [All exercises](README.md)

# Ultimate revision guide

| Page | Related tasks |
|---|---|
| [1](../source-13.md#page-1) | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) · [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) · [Configure HTTP readiness for an app listening on 8080.](probes.md#exercise-3) |
| [2](../source-13.md#page-2) | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [3](../source-13.md#page-3) | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [4](../source-13.md#page-4) | [DNS works but the client gets connection refused. Compare the Pod and Service paths.](services.md#exercise-5) |
| [5](../source-13.md#page-5) | [Patch one container by name without replacing a sibling container.](packaging.md#exercise-10) · [Validate the relationship between Deployment selectors and Pod template labels.](pod-design.md#exercise-5) · [A namespace enforces restricted Pod security. Adapt a Linux Pod to use a high port and a non-root identity.](scheduling.md#exercise-16) |
| [6](../source-13.md#page-6) | [Inject only key from the demo Secret into an environment variable.](configuration.md#exercise-7) · [Patch one container by name without replacing a sibling container.](packaging.md#exercise-10) · [An expected environment variable is absent. Check the actual key, source and container.](configuration.md#exercise-4) |
| [7](../source-13.md#page-7) | [A ConfigMap was edited but the app still uses old values. Choose the refresh method.](configuration.md#exercise-5) · [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) · [Create frontend with two replicas, then scale it to four.](pod-design.md#exercise-3) |
| [8](../source-13.md#page-8) | [Choose between an imperative command and a saved manifest.](workflow.md#exercise-12) · [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) · [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [9](../source-13.md#page-9) | [Add a team label without rewriting existing selectors.](packaging.md#exercise-9) |
