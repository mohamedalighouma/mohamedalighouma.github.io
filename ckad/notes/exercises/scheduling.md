[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Scheduling and resources

[Diagnose failures · Practice this topic](https://mohamedalighouma.github.io/ckad/cards/#scheduling) · [All study paths](../patterns.md)

- [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](#exercise-1)
- [Choose a node with disk=ssd and diagnose an unmatched selector.](#exercise-2)
- [Allow a Pod onto a node tainted dedicated=apps:NoSchedule.](#exercise-3)
- [A Pod cannot satisfy required anti-affinity. Identify the conflicting placement.](#exercise-4)
- [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](#exercise-5)
- [Find the extra CPU requested by a sidecar and compare it with actual usage.](#exercise-6)
- [Prove a container was OOMKilled before changing its memory limit.](#exercise-7)
- [A namespace rejects new workloads because its quota is exhausted. Quantify the shortfall.](#exercise-8)
- [A single Pod is rejected even though quota remains. Find applicable per-container defaults and bounds.](#exercise-9)
- [Separate admission rejection from a scheduling failure.](#exercise-10)
- [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](#exercise-11)
- [A Pod requests 100m and 256Mi for its app plus 50m and 128Mi for its sidecar. Can six fit in 1 CPU and 2Gi?](#exercise-12)
- [Create a quota in namespace one with 1 CPU and 1Gi in requests and twice that in limits.](#exercise-13)
- [Set a 50m minimum CPU request and a 500m default CPU limit per container.](#exercise-14)
- [A Pod gains default limits on submission. A second Pod is rejected for violating a security policy. Classify both decisions.](#exercise-15)
- [A namespace enforces restricted Pod security. Adapt a Linux Pod to use a high port and a non-root identity.](#exercise-16)
- [Compare cordon, drain and uncordon before scheduling node maintenance.](#exercise-17)

## Exercise 1

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-1)

**A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.**

<details>
<summary>Show solution</summary>

An empty nodeName plus FailedScheduling points to constraints or capacity. An assigned node shifts attention to volume setup, networking and image pulls.

```bash
kubectl get pod web -o wide
kubectl describe pod web
```

</details>

<details>
<summary>Related notes</summary>

- [C008 · PENDING POD](../cards-01.md#card-8)
- [C079 · UNSCHEDULABLE PODS](../cards-04.md#card-15)
- [C121 · IF YOU SEE “Pending”](../cards-06.md#card-17)
- [C205 · IF POD STATUS = Pending](../cards-12.md#card-1)
- [C243 · THE “PENDING” RULE](../cards-13.md#card-19)
- [C325 · POD = Pending](../cards-18.md#card-1)
- [C401 · NODE/SCHEDULING DEBUG FLOW](../cards-21.md#card-17)
- [C482 · “FIX PENDING POD”](../cards-25.md#card-18)
- [C705 · THE MOST IMPORTANT COMMAND](../cards-39.md#card-1)
- [C713 · FASTEST PENDING DEBUG FLOW](../cards-39.md#card-9)
- [C714 · ContainerCreating ≠ Pending](../cards-39.md#card-10)
- [C722 · FASTEST PENDING TROUBLESHOOTING MINDSET](../cards-39.md#card-18)
- [C723 · BIGGEST PENDING EXAM TRAPS](../cards-39.md#card-19)
- [C724 · THE BIGGEST PENDING SECRET](../cards-39.md#card-20)

[PDF 00 · p. 142](../source-00-3.md#page-142) · [PDF 00 · p. 162](../source-00-3.md#page-162) · [PDF 00 · p. 222](../source-00-4.md#page-222) · [PDF 00 · p. 253](../source-00-4.md#page-253)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 2

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-2)

**Choose a node with disk=ssd and diagnose an unmatched selector.**

<details>
<summary>Show solution</summary>

Check actual labels and set the Pod selector to a value present on an eligible node.

```bash
kubectl get nodes -L disk
```

```yaml
nodeSelector:
  disk: ssd
```

</details>

<details>
<summary>Related notes</summary>

- [C036 · POD CAN’T START AFTER NODE RESTART](../cards-02.md#card-15)
- [C377 · THE “NODESELECTOR” PATTERN](../cards-20.md#card-13)
- [C500 · NODESELECTOR WITH NO MATCHING NODE](../cards-26.md#card-16)
- [C562 · NODESELECTOR PATTERN](../cards-29.md#card-18)
- [C708 · MOST COMMON CAUSE #3](../cards-39.md#card-4)

[PDF 00 · p. 60](../source-00-1.md#page-60) · [PDF 00 · p. 61](../source-00-1.md#page-61) · [PDF 00 · p. 186](../source-00-3.md#page-186) · [PDF 00 · p. 437](../source-00-7.md#page-437)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 3

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-3)

**Allow a Pod onto a node tainted dedicated=apps:NoSchedule.**

<details>
<summary>Show solution</summary>

Match key, value and effect. Toleration permits scheduling but does not force placement.

```yaml
tolerations:
  - key: dedicated
    operator: Equal
    value: apps
    effect: NoSchedule
```

</details>

<details>
<summary>Related notes</summary>

- [C080 · TAINTS & TOLERATIONS](../cards-04.md#card-16)
- [C378 · THE “TOLERATIONS” PATTERN](../cards-20.md#card-14)
- [C563 · TOLERATION PATTERN](../cards-29.md#card-19)
- [C709 · MOST COMMON CAUSE #4](../cards-39.md#card-5)

[PDF 00 · p. 222](../source-00-4.md#page-222) · [PDF 00 · p. 223](../source-00-4.md#page-223) · [PDF 00 · p. 438](../source-00-7.md#page-438) · [PDF 00 · p. 550](../source-00-9.md#page-550)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 4

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-4)

**A Pod cannot satisfy required anti-affinity. Identify the conflicting placement.**

<details>
<summary>Show solution</summary>

Inspect topologyKey, matching Pods and eligible node labels. Relax a hard constraint only if the workload permits it.

```bash
kubectl get pod web -o yaml
kubectl get pods -o wide --show-labels
kubectl get nodes --show-labels
```

</details>

<details>
<summary>Related notes</summary>

- [C719 · AFFINITY/ANTI-AFFINITY PROBLEMS](../cards-39.md#card-15)

[PDF 00 · p. 47](../source-00-1.md#page-47) · [PDF 00 · p. 658](../source-00-11.md#page-658)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 5

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-5)

**Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.**

<details>
<summary>Show solution</summary>

The scheduler evaluates requests against allocatable capacity and existing reservations. CPU limits can throttle. A memory overrun can result in termination.

```bash
kubectl set resources deploy/web -c app --requests=cpu=100m,memory=128Mi --limits=cpu=500m,memory=256Mi
kubectl describe node worker
```

</details>

<details>
<summary>Related notes</summary>

- [C014 · RESOURCE LIMITS](../cards-01.md#card-14)
- [C059 · RESOURCE REQUESTS/LIMITS QUESTIONS](../cards-03.md#card-15)
- [C152 · THE “RESOURCE ISSUE” REFLEX](../cards-08.md#card-8)
- [C169 · “FIX THE RESOURCE LIMITS”](../cards-09.md#card-5)
- [C261 · “FIX RESOURCE ISSUES”](../cards-14.md#card-17)
- [C296 · FORGETTING RESOURCE REQUESTS](../cards-16.md#card-12)
- [C371 · THE “RESOURCE LIMITS” PATTERN](../cards-20.md#card-7)
- [C557 · RESOURCE REQUESTS/LIMITS PATTERN](../cards-29.md#card-13)
- [C706 · MOST COMMON PENDING CAUSE #1](../cards-39.md#card-2)
- [C712 · RESOURCE REQUESTS DRIVE SCHEDULING](../cards-39.md#card-8)
- [C717 · NODE CAPACITY CHECK](../cards-39.md#card-13)

[PDF 00 · p. 318](../source-00-5.md#page-318) · [PDF 00 · p. 30](../source-00-1.md#page-30) · [PDF 00 · p. 31](../source-00-1.md#page-31) · [PDF 00 · p. 32](../source-00-1.md#page-32)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 6

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-6)

**Find the extra CPU requested by a sidecar and compare it with actual usage.**

<details>
<summary>Show solution</summary>

Sum requests for concurrently running containers and account for init requirements and overhead. Metrics need a working metrics API.

```bash
kubectl get pod web -o jsonpath='{.spec.containers[*].resources.requests}'
kubectl top pod web --containers
```

</details>

<details>
<summary>Related notes</summary>

- [C275 · k top](../cards-15.md#card-11)
- [C660 · SIDECAR RESOURCE PROBLEMS](../cards-36.md#card-16)
- [C718 · MULTI-CONTAINER PENDING ISSUES](../cards-39.md#card-14)

[PDF 00 · p. 182](../source-00-3.md#page-182) · [PDF 00 · p. 625](../source-00-10.md#page-625) · [PDF 00 · p. 658](../source-00-11.md#page-658)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 7

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-7)

**Prove a container was OOMKilled before changing its memory limit.**

<details>
<summary>Show solution</summary>

Inspect the previous termination reason, memory limits and application behavior. A current usage sample may miss the peak.

```bash
kubectl describe pod web
kubectl top pod web --containers
```

</details>

<details>
<summary>Related notes</summary>

- [C078 · OOMKILLED](../cards-04.md#card-14)
- [C120 · IF YOU SEE “OOMKilled”](../cards-06.md#card-16)
- [C242 · THE “OOMKILLED” RULE](../cards-13.md#card-18)
- [C333 · OOMKILLED](../cards-18.md#card-9)
- [C396 · OOM DEBUG FLOW](../cards-21.md#card-12)
- [C692 · MOST COMMON CAUSE #5](../cards-38.md#card-8)

[PDF 00 · p. 206](../source-00-4.md#page-206) · [PDF 00 · p. 221](../source-00-4.md#page-221) · [PDF 00 · p. 253](../source-00-4.md#page-253) · [PDF 00 · p. 348](../source-00-6.md#page-348)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 8

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-8)

**A namespace rejects new workloads because its quota is exhausted. Quantify the shortfall.**

<details>
<summary>Show solution</summary>

Compare used and hard totals with the new workload’s requests multiplied by replicas. Supply required fields or reduce demand within the task constraints.

```bash
kubectl describe resourcequota -n dev
kubectl get pods -n dev
```

</details>

<details>
<summary>Related notes</summary>

- [C015 · RESOURCEQUOTA](../cards-01.md#card-15)
- [C061 · RESOURCEQUOTA QUESTIONS](../cards-03.md#card-17)
- [C111 · RESOURCEQUOTA BLOCKS EVERYTHING](../cards-06.md#card-7)
- [C282 · k describe quota](../cards-15.md#card-18)

[PDF 00 · p. 31](../source-00-1.md#page-31) · [PDF 00 · p. 59](../source-00-1.md#page-59) · [PDF 00 · p. 148](../source-00-3.md#page-148) · [PDF 00 · p. 207](../source-00-4.md#page-207)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 9

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-9)

**A single Pod is rejected even though quota remains. Find applicable per-container defaults and bounds.**

<details>
<summary>Show solution</summary>

Inspect LimitRange minimums, maximums, default requests and limits. Compare the server-admitted object with the input.

```bash
kubectl describe limitrange -n dev
kubectl apply --dry-run=server -n dev -f pod.yaml -o yaml
```

</details>

<details>
<summary>Related notes</summary>

- [C060 · LIMITRANGE QUESTIONS](../cards-03.md#card-16)
- [C112 · LIMITRANGE REJECTS POD](../cards-06.md#card-8)

[PDF 00 · p. 33](../source-00-1.md#page-33) · [PDF 00 · p. 35](../source-00-1.md#page-35) · [PDF 00 · p. 36](../source-00-1.md#page-36) · [PDF 00 · p. 37](../source-00-1.md#page-37)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 10

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-10)

**Separate admission rejection from a scheduling failure.**

<details>
<summary>Show solution</summary>

A rejected request creates no Pod. Read the API error or ReplicaSet events. Check namespace policy labels and required security settings.

```bash
kubectl get ns dev --show-labels
kubectl -n dev describe rs
kubectl apply --dry-run=server -n dev -f pod.yaml
```

</details>

<details>
<summary>Related notes</summary>

- [C085 · ADMISSION CONTROL FAILURES](../cards-05.md#card-1)

[PDF 00 · p. 21](../source-00-1.md#page-21) · [PDF 00 · p. 29](../source-00-1.md#page-29) · [PDF 00 · p. 34](../source-00-1.md#page-34) · [PDF 00 · p. 35](../source-00-1.md#page-35)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 11

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-11)

**Configure CPU autoscaling between two and five replicas and investigate unknown utilization.**

<details>
<summary>Show solution</summary>

Ensure target containers have CPU requests, a functioning metrics API and a valid scale target. Compare observed utilization with the target.

```bash
kubectl autoscale deployment web --min=2 --max=5 --cpu=70%
kubectl describe hpa web
kubectl top pods
```

</details>

<details>
<summary>Related notes</summary>

- [C031 · HPA NOT SCALING](../cards-02.md#card-10)
- [C132 · IF HPA DOESN’T SCALE](../cards-07.md#card-8)
- [C196 · HPA DOESN’T SCALE](../cards-10.md#card-12)
- [C220 · IF HPA DOESN’T SCALE](../cards-12.md#card-16)
- [C260 · “FIX HPA”](../cards-14.md#card-16)
- [C342 · HPA NOT SCALING](../cards-18.md#card-18)
- [C358 · THE “HPA DOES NOTHING” TRAP](../cards-19.md#card-14)
- [C382 · THE “HPA” PATTERN](../cards-20.md#card-18)
- [C397 · HPA DEBUG FLOW](../cards-21.md#card-13)
- [C479 · “FIX HPA”](../cards-25.md#card-15)

[PDF 00 · p. 181](../source-00-3.md#page-181) · [PDF 00 · p. 182](../source-00-3.md#page-182) · [PDF 00 · p. 260](../source-00-4.md#page-260) · [PDF 00 · p. 305](../source-00-5.md#page-305)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 12

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-12)

**A Pod requests 100m and 256Mi for its app plus 50m and 128Mi for its sidecar. Can six fit in 1 CPU and 2Gi?**

<details>
<summary>Show solution</summary>

One Pod requests 150m and 384Mi. Six need 900m and 2304Mi. Memory exceeds 2048Mi, so at most five fit if nothing else consumes quota and there is no Pod overhead.

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 71](../source-00-2.md#page-71) · [PDF 00 · p. 72](../source-00-2.md#page-72)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 13

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-13)

**Create a quota in namespace one with 1 CPU and 1Gi in requests and twice that in limits.**

<details>
<summary>Show solution</summary>

Check four separate counters. An admission rejection can result from any one of them.

```bash
kubectl create quota my-rq -n one --hard=requests.cpu=1,requests.memory=1Gi,limits.cpu=2,limits.memory=2Gi
kubectl describe quota my-rq -n one
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 31](../source-00-1.md#page-31) · [PDF 00 · p. 32](../source-00-1.md#page-32) · [PDF 00 · p. 33](../source-00-1.md#page-33) · [PDF 00 · p. 37](../source-00-1.md#page-37)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 14

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-14)

**Set a 50m minimum CPU request and a 500m default CPU limit per container.**

<details>
<summary>Show solution</summary>

Apply this object only in a dedicated practice namespace. Inspect the admitted defaults on a new Pod.

```yaml
apiVersion: v1
kind: LimitRange
metadata: {name: cpu-bounds}
spec:
  limits:
    - type: Container
      min: {cpu: 50m}
      defaultRequest: {cpu: 100m}
      default: {cpu: 500m}
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 33](../source-00-1.md#page-33) · [PDF 00 · p. 30](../source-00-1.md#page-30) · [PDF 00 · p. 32](../source-00-1.md#page-32) · [PDF 00 · p. 33](../source-00-1.md#page-33)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 15

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-15)

**A Pod gains default limits on submission. A second Pod is rejected for violating a security policy. Classify both decisions.**

<details>
<summary>Show solution</summary>

Mutation can supply defaults before validation. Validation accepts or rejects the resulting object. Compare the locally generated spec and the server dry run.

```bash
kubectl apply --dry-run=client -f pod.yaml -o yaml
kubectl apply --dry-run=server -f pod.yaml -o yaml
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 30](../source-00-1.md#page-30) · [PDF 00 · p. 35](../source-00-1.md#page-35) · [PDF 00 · p. 86](../source-00-2.md#page-86) · [PDF 07 · p. 5](../source-07.md#page-5)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 16

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-16)

**A namespace enforces restricted Pod security. Adapt a Linux Pod to use a high port and a non-root identity.**

<details>
<summary>Show solution</summary>

Select an image designed to run as the specified non-root user. Set seccomp, disable privilege escalation and drop capabilities. Validate against the actual namespace policy.

```yaml
apiVersion: v1
kind: Pod
metadata: {name: restricted-web}
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 101
    seccompProfile: {type: RuntimeDefault}
  containers:
    - name: web
      image: nginxinc/nginx-unprivileged:alpine
      ports: [{containerPort: 8080}]
      securityContext:
        allowPrivilegeEscalation: false
        capabilities: {drop: ["ALL"]}
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 1](../source-00-1.md#page-1) · [PDF 00 · p. 2](../source-00-1.md#page-2) · [PDF 00 · p. 3](../source-00-1.md#page-3) · [PDF 00 · p. 4](../source-00-1.md#page-4)

</details>

[Back to questions](#scheduling-and-resources)

## Exercise 17

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#scheduling-17)

**Compare cordon, drain and uncordon before scheduling node maintenance.**

<details>
<summary>Show solution</summary>

Cordon blocks ordinary new scheduling. Drain also requests eviction of existing eligible Pods. Uncordon restores scheduling. Check disruption budgets and local scratch data first. Use a dry run for this exercise.

```bash
kubectl get pdb -A
kubectl get pods -A --field-selector spec.nodeName=worker
kubectl drain worker --ignore-daemonsets --dry-run=server
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 61](../source-00-1.md#page-61)

</details>

[Back to questions](#scheduling-and-resources)

[Choose another topic](../patterns.md)
