[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Multi-container Pods

[Run applications · Practice this topic](https://mohamedalighouma.github.io/ckad/cards/#containers) · [All study paths](../patterns.md)

- [Choose an init container, a continuously running helper or separate Pods for three tasks.](#exercise-1)
- [Seed an emptyDir before nginx starts and serve the generated page.](#exercise-2)
- [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](#exercise-3)
- [Add a continuously running log reader to an existing Pod template.](#exercise-4)
- [A sidecar cannot see a file written by the app. Prove that the mounts share storage.](#exercise-5)
- [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](#exercise-6)
- [How can a helper reach an HTTP server in the same Pod without a Service?](#exercise-7)

## Exercise 1

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#containers-1)

**Choose an init container, a continuously running helper or separate Pods for three tasks.**

<details>
<summary>Show solution</summary>

Use a regular init container for setup that must finish first, a sidecar for continuous supporting work, and separate workloads for independently scaled processes. Containers in one Pod share its network.

</details>

<details>
<summary>Related notes</summary>

- [C016 · MULTI-CONTAINER PODS](../cards-01.md#card-16)
- [C053 · MULTI-CONTAINER POD QUESTIONS](../cards-03.md#card-9)
- [C256 · “CREATE MULTI-CONTAINER POD”](../cards-14.md#card-12)
- [C376 · THE “MULTI-CONTAINER POD” PATTERN](../cards-20.md#card-12)
- [C645 · MULTI-CONTAINER POD = SHARED LIFECYCLE](../cards-36.md#card-1)
- [C646 · INITCONTAINER VS SIDECAR](../cards-36.md#card-2)
- [C664 · THE BIGGEST MULTI-CONTAINER SECRET](../cards-36.md#card-20)

[PDF 00 · p. 123](../source-00-2.md#page-123) · [PDF 00 · p. 149](../source-00-3.md#page-149) · [PDF 00 · p. 200](../source-00-4.md#page-200) · [PDF 00 · p. 213](../source-00-4.md#page-213)

</details>

[Back to questions](#multi-container-pods)

## Exercise 2

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#containers-2)

**Seed an emptyDir before nginx starts and serve the generated page.**

<details>
<summary>Show solution</summary>

This Pod spec uses one volume with two different paths. The ordinary init container must exit successfully before nginx starts.

```yaml
volumes:
  - name: site
    emptyDir: {}
initContainers:
  - name: seed
    image: busybox:1.36
    command: ["sh","-c","echo ready > /out/index.html"]
    volumeMounts:
      - {name: site, mountPath: /out}
containers:
  - name: web
    image: nginx:alpine
    volumeMounts:
      - {name: site, mountPath: /usr/share/nginx/html}
```

</details>

<details>
<summary>Related notes</summary>

- [C476 · “CREATE INITCONTAINER”](../cards-25.md#card-12)
- [C055 · INITCONTAINER QUESTIONS](../cards-03.md#card-11)
- [C257 · “CREATE INITCONTAINER”](../cards-14.md#card-13)
- [C375 · THE “INITCONTAINER” PATTERN](../cards-20.md#card-11)
- [C560 · INITCONTAINER PATTERN](../cards-29.md#card-16)
- [C597 · INITCONTAINER + SHARED VOLUME](../cards-32.md#card-13)
- [C647 · INITCONTAINER FLOW](../cards-36.md#card-3)
- [C648 · INITCONTAINER PATTERN](../cards-36.md#card-4)
- [C859 · INITCONTAINERS + VOLUMES](../cards-46.md#card-15)

[PDF 00 · p. 202](../source-00-4.md#page-202) · [PDF 00 · p. 360](../source-00-6.md#page-360) · [PDF 00 · p. 436](../source-00-7.md#page-436) · [PDF 00 · p. 500](../source-00-8.md#page-500)

</details>

[Back to questions](#multi-container-pods)

## Exercise 3

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#containers-3)

**A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.**

<details>
<summary>Show solution</summary>

Inspect init status and logs. Verify DNS, command, mounted inputs and the dependency. Bound retry loops so a failed dependency becomes visible.

```bash
kubectl describe pod web
kubectl logs web -c seed
kubectl get pod web -o jsonpath='{.status.initContainerStatuses}'
```

</details>

<details>
<summary>Related notes</summary>

- [C129 · IF INITCONTAINER STUCK](../cards-07.md#card-5)
- [C153 · THE “INITCONTAINER STUCK” REFLEX](../cards-08.md#card-9)
- [C172 · “FIX THE INITCONTAINER”](../cards-09.md#card-8)
- [C218 · IF INITCONTAINER STUCK](../cards-12.md#card-14)
- [C338 · INIT:0/1](../cards-18.md#card-14)
- [C394 · INITCONTAINER DEBUG FLOW](../cards-21.md#card-10)
- [C649 · INITCONTAINER FAILURE BEHAVIOR](../cards-36.md#card-5)
- [C650 · INITCONTAINER DEBUG FLOW](../cards-36.md#card-6)
- [C659 · INITCONTAINER WAITING PATTERN](../cards-36.md#card-15)
- [C699 · INITCONTAINER CRASHES](../cards-38.md#card-15)

[PDF 00 · p. 149](../source-00-3.md#page-149) · [PDF 00 · p. 170](../source-00-3.md#page-170) · [PDF 00 · p. 202](../source-00-4.md#page-202) · [PDF 00 · p. 203](../source-00-4.md#page-203)

</details>

[Back to questions](#multi-container-pods)

## Exercise 4

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#containers-4)

**Add a continuously running log reader to an existing Pod template.**

<details>
<summary>Show solution</summary>

Append this container to containers. The app must write to a shared logs volume mounted by both containers. Inspect the reader logs separately.

```yaml
- name: reader
  image: busybox:1.36
  command: ["tail","-n","+1","-F","/logs/app.log"]
  volumeMounts:
    - {name: logs, mountPath: /logs}
```

</details>

<details>
<summary>Related notes</summary>

- [C054 · SIDECAR QUESTIONS](../cards-03.md#card-10)
- [C561 · SIDECAR PATTERN](../cards-29.md#card-17)
- [C598 · SIDECAR + SHARED VOLUME](../cards-32.md#card-14)
- [C651 · SIDECAR CONCEPT](../cards-36.md#card-7)
- [C652 · SIDECAR PATTERN](../cards-36.md#card-8)
- [C654 · SIDECAR LOGGING FLOW](../cards-36.md#card-10)

[PDF 00 · p. 201](../source-00-4.md#page-201) · [PDF 00 · p. 549](../source-00-9.md#page-549) · [PDF 00 · p. 581](../source-00-9.md#page-581) · [PDF 00 · p. 620](../source-00-10.md#page-620)

</details>

[Back to questions](#multi-container-pods)

## Exercise 5

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#containers-5)

**A sidecar cannot see a file written by the app. Prove that the mounts share storage.**

<details>
<summary>Show solution</summary>

Verify that both mounts reference the same volume. Compare the same relative file under each container’s mount path.

```bash
kubectl exec web -c app -- ls -l /var/log/app
kubectl exec web -c reader -- ls -l /logs
```

</details>

<details>
<summary>Related notes</summary>

- [C101 · EMPTYDIR SHARING FAILS](../cards-05.md#card-17)
- [C653 · SHARED EMPTYDIR PATTERN](../cards-36.md#card-9)
- [C658 · SHARED VOLUME DEBUGGING](../cards-36.md#card-14)
- [C858 · MULTI-CONTAINER SHARED VOLUMES](../cards-46.md#card-14)

[PDF 00 · p. 24](../source-00-1.md#page-24) · [PDF 00 · p. 27](../source-00-1.md#page-27) · [PDF 00 · p. 28](../source-00-1.md#page-28) · [PDF 00 · p. 166](../source-00-3.md#page-166)

</details>

[Back to questions](#multi-container-pods)

## Exercise 6

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#containers-6)

**A two-container Pod is 1/2 Ready. Identify and inspect the failing container.**

<details>
<summary>Show solution</summary>

Read each ready flag, then substitute the failing name in the log command. Inspect that container’s probe and restart count.

```bash
kubectl get pod web -o jsonpath='{range .status.containerStatuses[*]}{.name}{" "}{.ready}{"\\n"}{end}'
kubectl logs web -c reader
```

</details>

<details>
<summary>Related notes</summary>

- [C069 · WRONG CONTAINER DEBUGGING](../cards-04.md#card-5)
- [C100 · WRONG CONTAINER NAME](../cards-05.md#card-16)
- [C128 · IF MULTI-CONTAINER POD FAILS](../cards-07.md#card-4)
- [C171 · “FIX THE MULTI-CONTAINER POD”](../cards-09.md#card-7)
- [C182 · WRONG CONTAINER NAME](../cards-09.md#card-18)
- [C217 · IF MULTI-CONTAINER POD FAILS](../cards-12.md#card-13)
- [C288 · WRONG CONTAINER NAME](../cards-16.md#card-4)
- [C343 · MULTI-CONTAINER POD CONFUSION](../cards-18.md#card-19)
- [C355 · THE “MULTI-CONTAINER CONFUSION” TRAP](../cards-19.md#card-11)
- [C393 · MULTI-CONTAINER DEBUG FLOW](../cards-21.md#card-9)
- [C460 · THE GRADER CHECKS MULTI-CONTAINER FUNCTIONALITY](../cards-24.md#card-16)
- [C475 · “CREATE MULTI-CONTAINER POD”](../cards-25.md#card-11)
- [C491 · USING WRONG CONTAINER LOGS](../cards-26.md#card-7)
- [C656 · MULTI-CONTAINER DEBUG FLOW](../cards-36.md#card-12)
- [C657 · -c FLAG IS CRITICAL](../cards-36.md#card-13)
- [C661 · MULTI-CONTAINER READINESS ISSUES](../cards-36.md#card-17)
- [C662 · FASTEST MULTI-CONTAINER TROUBLESHOOTING MINDSET](../cards-36.md#card-18)
- [C663 · MOST COMMON MULTI-CONTAINER EXAM TRAPS](../cards-36.md#card-19)

[PDF 00 · p. 319](../source-00-5.md#page-319) · [PDF 00 · p. 52](../source-00-1.md#page-52) · [PDF 00 · p. 123](../source-00-2.md#page-123) · [PDF 00 · p. 171](../source-00-3.md#page-171)

</details>

[Back to questions](#multi-container-pods)

## Exercise 7

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#containers-7)

**How can a helper reach an HTTP server in the same Pod without a Service?**

<details>
<summary>Show solution</summary>

Containers share the Pod network namespace. Use loopback and avoid binding the same address and port twice.

```bash
kubectl exec web -c reader -- wget -qO- http://127.0.0.1:80
```

</details>

<details>
<summary>Related notes</summary>

- [C655 · CONTAINER COMMUNICATION VIA LOCALHOST](../cards-36.md#card-11)

[PDF 00 · p. 234](../source-00-4.md#page-234) · [PDF 00 · p. 622](../source-00-10.md#page-622)

</details>

[Back to questions](#multi-container-pods)

[Choose another topic](../patterns.md)
