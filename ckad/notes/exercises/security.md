[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Security contexts

[Secure and package · Practice this topic](https://mohamedalighouma.github.io/ckad/cards/#security) · [All study paths](../patterns.md)

- [Run all containers as UID 1000 and override just one container’s group.](#exercise-1)
- [Diagnose permission denied on a mounted directory without switching to root.](#exercise-2)
- [Grant a non-root process group access to a compatible volume.](#exercise-3)
- [An app with a read-only root filesystem needs scratch space in /tmp. Keep the root immutable.](#exercise-4)
- [Remove unnecessary Linux capabilities and prevent privilege escalation. Which exception might a low-port listener need?](#exercise-5)

## Exercise 1

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#security-1)

**Run all containers as UID 1000 and override just one container’s group.**

<details>
<summary>Show solution</summary>

Pod securityContext supplies defaults. Container-level settings override supported defaults. In a Deployment the Pod spec lives below spec.template.spec.

```yaml
securityContext:
  runAsNonRoot: true
  runAsUser: 1000
containers:
  - name: app
    image: busybox:1.36
    command: ["sleep","3600"]
    securityContext:
      runAsGroup: 2000
```

</details>

<details>
<summary>Related notes</summary>

- [C033 · SECURITYCONTEXT QUESTIONS](../cards-02.md#card-12)
- [C372 · THE “SECURITYCONTEXT” PATTERN](../cards-20.md#card-8)
- [C558 · SECURITYCONTEXT PATTERN](../cards-29.md#card-14)
- [C925 · SECURITYCONTEXT CONTROLS PRIVILEGES](../cards-50.md#card-1)
- [C926 · POD VS CONTAINER SECURITYCONTEXT](../cards-50.md#card-2)
- [C927 · RUNASUSER](../cards-50.md#card-3)
- [C936 · ROOT VS NON-ROOT](../cards-50.md#card-12)

[PDF 00 · p. 1](../source-00-1.md#page-1) · [PDF 00 · p. 2](../source-00-1.md#page-2) · [PDF 00 · p. 3](../source-00-1.md#page-3) · [PDF 00 · p. 4](../source-00-1.md#page-4)

</details>

[Back to questions](#security-contexts)

## Exercise 2

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#security-2)

**Diagnose permission denied on a mounted directory without switching to root.**

<details>
<summary>Show solution</summary>

Compare effective UID and groups with numeric ownership, mode and mount flags. Distinguish a read-only mount from missing write permission.

```bash
kubectl exec writer -- id
kubectl exec writer -- ls -ldn /data
kubectl exec writer -- test -w /data
kubectl describe pod writer
```

</details>

<details>
<summary>Related notes</summary>

- [C032 · POD CANNOT WRITE FILES](../cards-02.md#card-11)
- [C131 · IF POD CANNOT WRITE FILES](../cards-07.md#card-7)
- [C601 · FILE PERMISSIONS ISSUES](../cards-32.md#card-17)
- [C701 · FILESYSTEM/PERMISSION FAILURES](../cards-38.md#card-17)
- [C861 · FILESYSTEM PERMISSIONS](../cards-46.md#card-17)
- [C928 · PERMISSION DENIED ERRORS](../cards-50.md#card-4)
- [C933 · FAST SECURITY DEBUG FLOW](../cards-50.md#card-9)
- [C934 · CHECK CONTAINER USER](../cards-50.md#card-10)
- [C935 · VOLUME PERMISSION FAILURES](../cards-50.md#card-11)
- [C941 · FASTEST SECURITY TROUBLESHOOTING MINDSET](../cards-50.md#card-17)
- [C942 · MOST COMMON SECURITYCONTEXT EXAM TRAPS](../cards-50.md#card-18)
- [C943 · BIGGEST SECURITYCONTEXT EXAM PATTERN](../cards-50.md#card-19)
- [C944 · THE BIGGEST SECURITYCONTEXT SECRET](../cards-50.md#card-20)

[PDF 00 · p. 614](../source-00-10.md#page-614) · [PDF 00 · p. 27](../source-00-1.md#page-27) · [PDF 00 · p. 182](../source-00-3.md#page-182) · [PDF 00 · p. 259](../source-00-4.md#page-259)

</details>

[Back to questions](#security-contexts)

## Exercise 3

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#security-3)

**Grant a non-root process group access to a compatible volume.**

<details>
<summary>Show solution</summary>

Place fsGroup at Pod scope. The volume driver and filesystem must support the requested ownership behavior.

```yaml
securityContext:
  runAsUser: 1000
  runAsGroup: 1000
  fsGroup: 2000
```

</details>

<details>
<summary>Related notes</summary>

- [C929 · FSGROUP](../cards-50.md#card-5)

[PDF 00 · p. 183](../source-00-3.md#page-183) · [PDF 00 · p. 771](../source-00-12.md#page-771)

</details>

[Back to questions](#security-contexts)

## Exercise 4

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#security-4)

**An app with a read-only root filesystem needs scratch space in /tmp. Keep the root immutable.**

<details>
<summary>Show solution</summary>

Provide a writable emptyDir only for the required path.

```yaml
volumes:
  - name: tmp
    emptyDir: {}
containers:
  - name: app
    image: busybox:1.36
    command: ["sleep","3600"]
    securityContext: {readOnlyRootFilesystem: true}
    volumeMounts:
      - {name: tmp, mountPath: /tmp}
```

</details>

<details>
<summary>Related notes</summary>

- [C930 · READONLYROOTFILESYSTEM](../cards-50.md#card-6)

[PDF 00 · p. 26](../source-00-1.md#page-26) · [PDF 00 · p. 771](../source-00-12.md#page-771) · [PDF 00 · p. 772](../source-00-12.md#page-772)

</details>

[Back to questions](#security-contexts)

## Exercise 5

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#security-5)

**Remove unnecessary Linux capabilities and prevent privilege escalation. Which exception might a low-port listener need?**

<details>
<summary>Show solution</summary>

Use a container securityContext. Prefer an unprivileged port. If the environment requires it and policy allows it, add only NET_BIND_SERVICE under capabilities.

```yaml
securityContext:
  privileged: false
  allowPrivilegeEscalation: false
  capabilities:
    drop: ["ALL"]
  seccompProfile:
    type: RuntimeDefault
```

</details>

<details>
<summary>Related notes</summary>

- [C034 · CAPABILITIES QUESTIONS](../cards-02.md#card-13)
- [C373 · THE “CAPABILITIES DROP” PATTERN](../cards-20.md#card-9)
- [C559 · CAPABILITIES DROP PATTERN](../cards-29.md#card-15)
- [C931 · CAPABILITIES](../cards-50.md#card-7)
- [C932 · PRIVILEGED CONTAINERS](../cards-50.md#card-8)
- [C937 · ALLOWPRIVILEGEESCALATION](../cards-50.md#card-13)

[PDF 00 · p. 1](../source-00-1.md#page-1) · [PDF 00 · p. 2](../source-00-1.md#page-2) · [PDF 00 · p. 3](../source-00-1.md#page-3) · [PDF 00 · p. 4](../source-00-1.md#page-4)

</details>

[Back to questions](#security-contexts)

[Choose another topic](../patterns.md)
