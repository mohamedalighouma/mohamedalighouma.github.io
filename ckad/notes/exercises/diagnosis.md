[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Pod diagnosis

[Diagnose failures · Practice this topic](https://mohamedalighouma.github.io/ckad/cards/#diagnosis) · [All study paths](../patterns.md)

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

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-1)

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

- [C019 · MOST IMPORTANT DEBUGGING WORKFLOW](../cards-01.md#card-19)
- [C090 · THE MOST IMPORTANT UNIVERSAL CHECKLIST](../cards-05.md#card-6)
- [C114 · THE MOST IMPORTANT POD DEBUGGING FLOW](../cards-06.md#card-10)
- [C136 · THE FASTEST UNIVERSAL DEBUGGING METHOD](../cards-07.md#card-12)
- [C140 · THE “POD BROKEN” REFLEX](../cards-07.md#card-16)
- [C177 · “DEBUG THIS APPLICATION”](../cards-09.md#card-13)
- [C202 · THE UNIVERSAL CKAD DEBUGGING FLOW](../cards-10.md#card-18)
- [C226 · THE “80/20 DEBUG RULE”](../cards-13.md#card-2)
- [C312 · USE SHORT DEBUG LOOPS](../cards-17.md#card-8)
- [C363 · THE “RANDOM DEBUGGING” TRAP](../cards-19.md#card-19)
- [C385 · UNIVERSAL POD DEBUG FLOW](../cards-21.md#card-1)
- [C404 · THE BIGGEST CKAD TROUBLESHOOTING SECRET](../cards-21.md#card-20)
- [C407 · RANDOM DEBUGGING](../cards-22.md#card-3)
- [C419 · PANIC DEBUGGING](../cards-22.md#card-15)
- [C507 · USE A FIXED DEBUGGING ORDER](../cards-27.md#card-3)
- [C510 · USE VISUAL PATTERNS](../cards-27.md#card-6)
- [C522 · NEVER DEBUG BLINDLY](../cards-27.md#card-18)
- [C682 · FASTEST EXAM DEBUG FLOW](../cards-37.md#card-18)

[PDF 00 · p. 312](../source-00-5.md#page-312) · [PDF 00 · p. 66](../source-00-2.md#page-66) · [PDF 00 · p. 77](../source-00-2.md#page-77) · [PDF 00 · p. 119](../source-00-2.md#page-119)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 2

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-2)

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

- [C200 · EVENTS SECTION = GOLD](../cards-10.md#card-16)
- [C230 · THE “EVENTS ARE GOLD” RULE](../cards-13.md#card-6)
- [C265 · k describe = THE KING COMMAND](../cards-15.md#card-1)
- [C274 · k get events](../cards-15.md#card-10)
- [C313 · ALWAYS CHECK EVENTS EARLY](../cards-17.md#card-9)
- [C402 · THE “DESCRIBE FIRST” STRATEGY](../cards-21.md#card-18)
- [C408 · IGNORING EVENTS](../cards-22.md#card-4)
- [C428 · DESCRIBE EVERYTHING](../cards-23.md#card-4)
- [C437 · CHECK EVENTS AUTOMATICALLY](../cards-23.md#card-13)
- [C542 · EVENTS TIMELINE](../cards-28.md#card-18)
- [C675 · describe IS YOUR BEST FRIEND](../cards-37.md#card-11)
- [C676 · EVENTS SOLVE MOST PROBLEMS](../cards-37.md#card-12)
- [C721 · EVENTS ARE THE REAL ANSWER](../cards-39.md#card-17)

[PDF 00 · p. 320](../source-00-5.md#page-320) · [PDF 00 · p. 53](../source-00-1.md#page-53) · [PDF 00 · p. 119](../source-00-2.md#page-119) · [PDF 00 · p. 307](../source-00-5.md#page-307)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 3

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-3)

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

- [C006 · CRASHLOOPBACKOFF](../cards-01.md#card-6)
- [C048 · POD KEEPS RESTARTING](../cards-03.md#card-4)
- [C116 · IF YOU SEE “CrashLoopBackOff”](../cards-06.md#card-12)
- [C141 · THE “APP CRASHING” REFLEX](../cards-07.md#card-17)
- [C162 · “FIX THE CRASHING POD”](../cards-08.md#card-18)
- [C188 · FORGETTING “--previous”](../cards-10.md#card-4)
- [C207 · IF POD STATUS = CrashLoopBackOff](../cards-12.md#card-3)
- [C232 · THE “PREVIOUS LOGS” RULE](../cards-13.md#card-8)
- [C247 · “FIX A CRASHING POD”](../cards-14.md#card-3)
- [C266 · k logs --previous = THE CRASH SOLVER](../cards-15.md#card-2)
- [C292 · FORGETTING --previous](../cards-16.md#card-8)
- [C326 · POD = CrashLoopBackOff](../cards-18.md#card-2)
- [C409 · DEBUGGING WITHOUT --previous](../cards-22.md#card-5)
- [C466 · “FIX CRASHLOOPBACKOFF”](../cards-25.md#card-2)
- [C488 · FORGETTING --previous](../cards-26.md#card-4)
- [C677 · --previous SAVES CRASHLOOPS](../cards-37.md#card-13)
- [C685 · CRASHLOOPBACKOFF MEANS](../cards-38.md#card-1)
- [C686 · THE MOST IMPORTANT COMMAND](../cards-38.md#card-2)
- [C687 · describe REVEALS ROOT CAUSE](../cards-38.md#card-3)
- [C694 · FASTEST CRASHLOOP FLOW](../cards-38.md#card-10)
- [C703 · BIGGEST CRASHLOOP EXAM TRAPS](../cards-38.md#card-19)
- [C704 · THE BIGGEST CRASHLOOP SECRET](../cards-38.md#card-20)

[PDF 00 · p. 65](../source-00-1.md#page-65) · [PDF 00 · p. 116](../source-00-2.md#page-116) · [PDF 00 · p. 139](../source-00-3.md#page-139) · [PDF 00 · p. 140](../source-00-3.md#page-140)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 4

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-4)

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

- [C206 · IF POD STATUS = Error](../cards-12.md#card-2)
- [C231 · THE “LOGS BEFORE YAML” RULE](../cards-13.md#card-7)
- [C349 · THE “NO LOGS” TRAP](../cards-19.md#card-5)
- [C429 · LOGS FIRST](../cards-23.md#card-5)
- [C702 · APPLICATION LOGS ARE EVERYTHING](../cards-38.md#card-18)

[PDF 00 · p. 52](../source-00-1.md#page-52) · [PDF 00 · p. 325](../source-00-5.md#page-325) · [PDF 00 · p. 342](../source-00-6.md#page-342) · [PDF 00 · p. 384](../source-00-6.md#page-384)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 5

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-5)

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

- [C695 · EXIT CODES MATTER](../cards-38.md#card-11)

[PDF 00 · p. 644](../source-00-10.md#page-644)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 6

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-6)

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

- [C077 · WRONG COMMAND / ARGS](../cards-04.md#card-13)
- [C691 · MOST COMMON CAUSE #4](../cards-38.md#card-7)

[PDF 00 · p. 160](../source-00-3.md#page-160) · [PDF 00 · p. 220](../source-00-4.md#page-220) · [PDF 00 · p. 641](../source-00-10.md#page-641) · [PDF 00 · p. 642](../source-00-10.md#page-642)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 7

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-7)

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

- [C693 · MOST COMMON CAUSE #6](../cards-38.md#card-9)

[PDF 00 · p. 624](../source-00-10.md#page-624) · [PDF 00 · p. 643](../source-00-10.md#page-643)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 8

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-8)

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

- [C047 · POD IS RUNNING BUT CONTAINER NOT READY](../cards-03.md#card-3)
- [C528 · WATCH MODE](../cards-28.md#card-4)
- [C581 · WATCHING PODS LIVE](../cards-30.md#card-17)
- [C681 · watch MINDSET](../cards-37.md#card-17)
- [C697 · WATCHING RESTARTS LIVE](../cards-38.md#card-13)
- [C716 · WATCH PENDING PODS LIVE](../cards-39.md#card-12)

[PDF 00 · p. 193](../source-00-3.md#page-193) · [PDF 00 · p. 194](../source-00-3.md#page-194) · [PDF 00 · p. 416](../source-00-7.md#page-416) · [PDF 00 · p. 531](../source-00-9.md#page-531)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 9

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-9)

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

- [C395 · IMAGEPULL DEBUG FLOW](../cards-21.md#card-11)
- [C456 · THE GRADER CHECKS CONTAINER IMAGE](../cards-24.md#card-12)
- [C007 · IMAGEPULLBACKOFF](../cards-01.md#card-7)
- [C119 · IF YOU SEE “ImagePullBackOff”](../cards-06.md#card-15)
- [C299 · WRONG IMAGE TAG](../cards-16.md#card-15)
- [C332 · IMAGEPULLBACKOFF](../cards-18.md#card-8)
- [C477 · “FIX IMAGEPULLBACKOFF”](../cards-25.md#card-13)
- [C495 · WRONG IMAGE TAG](../cards-26.md#card-11)
- [C577 · IMAGEPULLBACKOFF DURING ROLLOUT](../cards-30.md#card-13)
- [C700 · IMAGE ERRORS ≠ CRASHLOOPBACKOFF](../cards-38.md#card-16)
- [C715 · IMAGEPULLBACKOFF RELATIONSHIP](../cards-39.md#card-11)
- [C725 · IMAGEPULLBACKOFF MEANS](../cards-40.md#card-1)
- [C726 · THE MOST IMPORTANT COMMAND](../cards-40.md#card-2)
- [C727 · MOST COMMON CAUSE #1](../cards-40.md#card-3)
- [C728 · MOST COMMON CAUSE #2](../cards-40.md#card-4)
- [C732 · ErrImagePull VS ImagePullBackOff](../cards-40.md#card-8)
- [C734 · FAST IMAGE DEBUG FLOW](../cards-40.md#card-10)
- [C735 · VERIFY IMAGE USED BY POD](../cards-40.md#card-11)
- [C736 · IMAGE ERRORS VS CRASHLOOPS](../cards-40.md#card-12)
- [C739 · FASTEST IMAGE TROUBLESHOOTING MINDSET](../cards-40.md#card-15)
- [C742 · EVENTS ARE EVERYTHING](../cards-40.md#card-18)
- [C743 · BIGGEST IMAGEPULL EXAM TRAPS](../cards-40.md#card-19)
- [C744 · THE BIGGEST IMAGEPULL SECRET](../cards-40.md#card-20)

[PDF 00 · p. 317](../source-00-5.md#page-317) · [PDF 00 · p. 126](../source-00-2.md#page-126) · [PDF 00 · p. 141](../source-00-3.md#page-141) · [PDF 00 · p. 161](../source-00-3.md#page-161)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 10

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-10)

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

- [C105 · POD CAN’T PULL PRIVATE IMAGE](../cards-06.md#card-1)
- [C195 · MISSING imagePullSecrets](../cards-10.md#card-11)
- [C710 · MOST COMMON CAUSE #5](../cards-39.md#card-6)
- [C729 · MOST COMMON CAUSE #3](../cards-40.md#card-5)
- [C730 · IMAGEPULLSECRET PATTERN](../cards-40.md#card-6)
- [C740 · COMMON REGISTRY SECRET MISTAKES](../cards-40.md#card-16)
- [C741 · VERIFY SECRET EXISTS](../cards-40.md#card-17)

[PDF 00 · p. 141](../source-00-3.md#page-141) · [PDF 00 · p. 161](../source-00-3.md#page-161) · [PDF 00 · p. 242](../source-00-4.md#page-242) · [PDF 00 · p. 304](../source-00-5.md#page-304)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 11

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-11)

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

- [C731 · MOST COMMON CAUSE #4](../cards-40.md#card-7)

[PDF 00 · p. 47](../source-00-1.md#page-47) · [PDF 00 · p. 653](../source-00-11.md#page-653) · [PDF 00 · p. 665](../source-00-11.md#page-665)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 12

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-12)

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

- [C733 · IMAGEPULLPOLICY CONFUSION](../cards-40.md#card-9)

[PDF 00 · p. 666](../source-00-11.md#page-666)

</details>

[Back to questions](#pod-diagnosis)

## Exercise 13

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#diagnosis-13)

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

- [C737 · MULTI-CONTAINER IMAGE FAILURES](../cards-40.md#card-13)
- [C738 · INITCONTAINER IMAGE FAILURES](../cards-40.md#card-14)

[PDF 00 · p. 668](../source-00-11.md#page-668) · [PDF 00 · p. 669](../source-00-11.md#page-669)

</details>

[Back to questions](#pod-diagnosis)

[Choose another topic](../patterns.md)
