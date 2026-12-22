[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Pod diagnosis

- [Triage an unfamiliar application failure before editing anything.](#exercise-1)
- [Find recent events for one Pod without unrelated namespace noise.](#exercise-2)
- [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](#exercise-3)
- [A failed Pod has no current logs. Was the application ever started?](#exercise-4)
- [Compare exit codes 0, 1 and 137 in a restarting workload.](#exercise-5)
- [A shell pipeline was passed as one executable name. Repair the container command.](#exercise-6)
- [The app exits because its database is unavailable. How do you separate DNS from startup ordering?](#exercise-7)
- [Watch a Pod transition from Pending to Running and detect restarts.](#exercise-8)
- [Distinguish a missing image tag from a crashing application and repair the Deployment.](#exercise-9)
- [A private image returns unauthorized. Wire an existing registry Secret into the Pod.](#exercise-10)
- [An image pull times out on one node only. Where should you look?](#exercise-11)
- [Choose a pull policy for a versioned image that should reuse a local copy.](#exercise-12)
- [Find which image failed when both init and application containers exist.](#exercise-13)

## Exercise 1

**Triage an unfamiliar application failure before editing anything.**

<details>
<summary>Show solution</summary>

Check phase, readiness, restarts and recent events. For a terminated container inspect logs. For a healthy workload move outward to its Service and client.

```bash
kubectl get pods -o wide
kubectl describe pod web
kubectl get events --sort-by=.metadata.creationTimestamp
```

</details>

<details>
<summary>Related notes</summary>

[C019](../cards-01.md#card-19) · [C090](../cards-05.md#card-6) · [C114](../cards-06.md#card-10) · [C136](../cards-07.md#card-12) · [C140](../cards-07.md#card-16) · [C177](../cards-09.md#card-13) · [C202](../cards-10.md#card-18) · [C226](../cards-13.md#card-2) · [C312](../cards-17.md#card-8) · [C363](../cards-19.md#card-19) · [C385](../cards-21.md#card-1) · [C404](../cards-21.md#card-20) · [C407](../cards-22.md#card-3) · [C419](../cards-22.md#card-15) · [C507](../cards-27.md#card-3) · [C510](../cards-27.md#card-6) · [C522](../cards-27.md#card-18) · [C682](../cards-37.md#card-18) · [PDF 00 · p. 312](../source-00-5.md#page-312) · [PDF 00 · p. 66](../source-00-2.md#page-66) · [PDF 00 · p. 77](../source-00-2.md#page-77) · [PDF 00 · p. 119](../source-00-2.md#page-119)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 2

**Find recent events for one Pod without unrelated namespace noise.**

<details>
<summary>Show solution</summary>

Read event reasons and messages together. Repeated events can be aggregated.

```bash
kubectl get events --field-selector involvedObject.kind=Pod,involvedObject.name=web --sort-by=.metadata.creationTimestamp
```

</details>

<details>
<summary>Related notes</summary>

[C200](../cards-10.md#card-16) · [C230](../cards-13.md#card-6) · [C265](../cards-15.md#card-1) · [C274](../cards-15.md#card-10) · [C313](../cards-17.md#card-9) · [C402](../cards-21.md#card-18) · [C408](../cards-22.md#card-4) · [C428](../cards-23.md#card-4) · [C437](../cards-23.md#card-13) · [C542](../cards-28.md#card-18) · [C675](../cards-37.md#card-11) · [C676](../cards-37.md#card-12) · [C721](../cards-39.md#card-17) · [PDF 00 · p. 320](../source-00-5.md#page-320) · [PDF 00 · p. 53](../source-00-1.md#page-53) · [PDF 00 · p. 119](../source-00-2.md#page-119) · [PDF 00 · p. 307](../source-00-5.md#page-307)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 3

**A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.**

<details>
<summary>Show solution</summary>

Compare last state, exit reason and previous logs. Repair the owning workload and watch the restart count stabilize.

```bash
kubectl describe pod web
kubectl logs web -c app --previous
kubectl get pods -w
```

</details>

<details>
<summary>Related notes</summary>

[C006](../cards-01.md#card-6) · [C048](../cards-03.md#card-4) · [C116](../cards-06.md#card-12) · [C141](../cards-07.md#card-17) · [C162](../cards-08.md#card-18) · [C188](../cards-10.md#card-4) · [C207](../cards-12.md#card-3) · [C232](../cards-13.md#card-8) · [C247](../cards-14.md#card-3) · [C266](../cards-15.md#card-2) · [C292](../cards-16.md#card-8) · [C326](../cards-18.md#card-2) · [C409](../cards-22.md#card-5) · [C466](../cards-25.md#card-2) · [C488](../cards-26.md#card-4) · [C677](../cards-37.md#card-13) · [C685](../cards-38.md#card-1) · [C686](../cards-38.md#card-2) · [C687](../cards-38.md#card-3) · [C694](../cards-38.md#card-10) · [C703](../cards-38.md#card-19) · [C704](../cards-38.md#card-20) · [PDF 00 · p. 65](../source-00-1.md#page-65) · [PDF 00 · p. 116](../source-00-2.md#page-116) · [PDF 00 · p. 139](../source-00-3.md#page-139) · [PDF 00 · p. 140](../source-00-3.md#page-140)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 4

**A failed Pod has no current logs. Was the application ever started?**

<details>
<summary>Show solution</summary>

Look for a waiting reason, a terminated state, a wrong container name or prior instance. Image and mount failures can occur before any application logs exist.

```bash
kubectl get pod web -o jsonpath='{.status.containerStatuses}'
kubectl logs web --all-containers --tail=40
```

</details>

<details>
<summary>Related notes</summary>

[C206](../cards-12.md#card-2) · [C231](../cards-13.md#card-7) · [C349](../cards-19.md#card-5) · [C429](../cards-23.md#card-5) · [C702](../cards-38.md#card-18) · [PDF 00 · p. 52](../source-00-1.md#page-52) · [PDF 00 · p. 325](../source-00-5.md#page-325) · [PDF 00 · p. 342](../source-00-6.md#page-342) · [PDF 00 · p. 384](../source-00-6.md#page-384)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 5

**Compare exit codes 0, 1 and 137 in a restarting workload.**

<details>
<summary>Show solution</summary>

Zero indicates successful termination, 1 a generic failure and 137 often SIGKILL. Confirm OOMKilled in the termination reason before attributing 137 to memory.

```bash
kubectl get pod web -o jsonpath='{.status.containerStatuses[*].lastState.terminated}'
```

</details>

<details>
<summary>Related notes</summary>

[C695](../cards-38.md#card-11) · [PDF 00 · p. 644](../source-00-10.md#page-644)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 6

**A shell pipeline was passed as one executable name. Repair the container command.**

<details>
<summary>Show solution</summary>

Use a shell only if the image includes it. command overrides the entrypoint and args supplies its arguments.

```yaml
command: ["/bin/sh", "-c"]
args: ["printf ready > /tmp/status && exec nginx -g 'daemon off\u003b'"]
```

</details>

<details>
<summary>Related notes</summary>

[C077](../cards-04.md#card-13) · [C691](../cards-38.md#card-7) · [PDF 00 · p. 160](../source-00-3.md#page-160) · [PDF 00 · p. 220](../source-00-4.md#page-220) · [PDF 00 · p. 641](../source-00-10.md#page-641) · [PDF 00 · p. 642](../source-00-10.md#page-642)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 7

**The app exits because its database is unavailable. How do you separate DNS from startup ordering?**

<details>
<summary>Show solution</summary>

Resolve the dependency from an equivalent client and test its port. Add bounded retries in the application or a startup dependency check. A probe cannot repair an exiting process.

```bash
kubectl exec client -- nslookup db
kubectl exec client -- nc -vz db 5432
```

</details>

<details>
<summary>Related notes</summary>

[C693](../cards-38.md#card-9) · [PDF 00 · p. 624](../source-00-10.md#page-624) · [PDF 00 · p. 643](../source-00-10.md#page-643)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 8

**Watch a Pod transition from Pending to Running and detect restarts.**

<details>
<summary>Show solution</summary>

Watch the same label throughout a rollout. Compare the Pod name and restart count to distinguish replacement from an in-place restart.

```bash
kubectl get pods -l app=web -w
```

</details>

<details>
<summary>Related notes</summary>

[C047](../cards-03.md#card-3) · [C528](../cards-28.md#card-4) · [C581](../cards-30.md#card-17) · [C681](../cards-37.md#card-17) · [C697](../cards-38.md#card-13) · [C716](../cards-39.md#card-12) · [PDF 00 · p. 193](../source-00-3.md#page-193) · [PDF 00 · p. 194](../source-00-3.md#page-194) · [PDF 00 · p. 416](../source-00-7.md#page-416) · [PDF 00 · p. 531](../source-00-9.md#page-531)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 9

**Distinguish a missing image tag from a crashing application and repair the Deployment.**

<details>
<summary>Show solution</summary>

ErrImagePull reports a failed pull. ImagePullBackOff adds retry delay. Verify the repository, tag and container name in events before changing the template.

```bash
kubectl describe pod web
kubectl get deploy web -o jsonpath='{.spec.template.spec.containers[*].image}'
kubectl set image deployment/web app=nginx:alpine
kubectl rollout status deployment/web
```

</details>

<details>
<summary>Related notes</summary>

[C395](../cards-21.md#card-11) · [C456](../cards-24.md#card-12) · [C007](../cards-01.md#card-7) · [C119](../cards-06.md#card-15) · [C299](../cards-16.md#card-15) · [C332](../cards-18.md#card-8) · [C477](../cards-25.md#card-13) · [C495](../cards-26.md#card-11) · [C577](../cards-30.md#card-13) · [C700](../cards-38.md#card-16) · [C715](../cards-39.md#card-11) · [C725](../cards-40.md#card-1) · [C726](../cards-40.md#card-2) · [C727](../cards-40.md#card-3) · [C728](../cards-40.md#card-4) · [C732](../cards-40.md#card-8) · [C734](../cards-40.md#card-10) · [C735](../cards-40.md#card-11) · [C736](../cards-40.md#card-12) · [C739](../cards-40.md#card-15) · [C742](../cards-40.md#card-18) · [C743](../cards-40.md#card-19) · [C744](../cards-40.md#card-20) · [PDF 00 · p. 317](../source-00-5.md#page-317) · [PDF 00 · p. 126](../source-00-2.md#page-126) · [PDF 00 · p. 141](../source-00-3.md#page-141) · [PDF 00 · p. 161](../source-00-3.md#page-161)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 10

**A private image returns unauthorized. Wire an existing registry Secret into the Pod.**

<details>
<summary>Show solution</summary>

Confirm registry host, namespace and Secret type without printing credentials. Place the reference in the Pod spec.

```bash
kubectl get secret regcred -o jsonpath='{.type}'
```

```yaml
imagePullSecrets:
  - name: regcred
```

</details>

<details>
<summary>Related notes</summary>

[C105](../cards-06.md#card-1) · [C195](../cards-10.md#card-11) · [C710](../cards-39.md#card-6) · [C729](../cards-40.md#card-5) · [C730](../cards-40.md#card-6) · [C740](../cards-40.md#card-16) · [C741](../cards-40.md#card-17) · [PDF 00 · p. 141](../source-00-3.md#page-141) · [PDF 00 · p. 161](../source-00-3.md#page-161) · [PDF 00 · p. 242](../source-00-4.md#page-242) · [PDF 00 · p. 304](../source-00-5.md#page-304)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 11

**An image pull times out on one node only. Where should you look?**

<details>
<summary>Show solution</summary>

Compare Pod placement and events. Image pulls originate from the node runtime. Check node DNS, registry routing and trust with the cluster operator.

```bash
kubectl get pods -o wide
kubectl describe pod web
```

</details>

<details>
<summary>Related notes</summary>

[C731](../cards-40.md#card-7) · [PDF 00 · p. 47](../source-00-1.md#page-47) · [PDF 00 · p. 653](../source-00-11.md#page-653) · [PDF 00 · p. 665](../source-00-11.md#page-665)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 12

**Choose a pull policy for a versioned image that should reuse a local copy.**

<details>
<summary>Show solution</summary>

IfNotPresent reuses cached images. Always resolves the reference on each start. Use a digest when exact content matters.

```yaml
image: nginx:1.27
imagePullPolicy: IfNotPresent
```

</details>

<details>
<summary>Related notes</summary>

[C733](../cards-40.md#card-9) · [PDF 00 · p. 666](../source-00-11.md#page-666)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 13

**Find which image failed when both init and application containers exist.**

<details>
<summary>Show solution</summary>

Compare both status arrays and inspect the failing container’s events before changing an image.

```bash
kubectl get pod web -o jsonpath='{.status.initContainerStatuses[*].name} {.status.containerStatuses[*].name}'
kubectl describe pod web
```

</details>

<details>
<summary>Related notes</summary>

[C737](../cards-40.md#card-13) · [C738](../cards-40.md#card-14) · [PDF 00 · p. 668](../source-00-11.md#page-668) · [PDF 00 · p. 669](../source-00-11.md#page-669)

</details>

[Back to questions](#pod-diagnosis)

[Next topic →](scheduling.md)
