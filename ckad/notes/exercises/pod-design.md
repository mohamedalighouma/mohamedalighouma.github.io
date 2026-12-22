[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Pod design and rollouts

[Start here · Practice this topic](https://mohamedalighouma.github.io/ckad/cards/#pod-design) · [All study paths](../patterns.md)

- [Create nginx1, nginx2 and nginx3 with app=v1 and verify the selection.](#exercise-1)
- [Relabel nginx3 as v2 and annotate it with reason=canary.](#exercise-2)
- [Create frontend with two replicas, then scale it to four.](#exercise-3)
- [A Deployment has no healthy Pods. Find where reconciliation stopped.](#exercise-4)
- [Validate the relationship between Deployment selectors and Pod template labels.](#exercise-5)
- [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](#exercise-6)
- [Restore revision 2 from the retained rollout history.](#exercise-7)
- [Allow one extra replica during rollout and require all desired replicas to stay available.](#exercise-8)
- [Old replicas serve traffic while a new revision crashes. Find the failing version.](#exercise-9)
- [Batch an image update and environment change into one rollout.](#exercise-10)

## Exercise 1

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#pod-design-1)

**Create nginx1, nginx2 and nginx3 with app=v1 and verify the selection.**

<details>
<summary>Show solution</summary>

Run in a fresh namespace. Expect three matching Pods.

```bash
for i in 1 2 3
do
  kubectl run "nginx$i" --image=nginx:alpine --restart=Never --labels=app=v1
done
kubectl get pods -l app=v1 --show-labels
```

</details>

<details>
<summary>Related notes</summary>

- [C245 · “CREATE A POD FAST”](../cards-14.md#card-1)
- [C545 · BASIC CONTAINER PATTERN](../cards-29.md#card-1)

[PDF 00 · p. 48](../source-00-1.md#page-48) · [PDF 00 · p. 63](../source-00-1.md#page-63) · [PDF 00 · p. 96](../source-00-2.md#page-96) · [PDF 00 · p. 115](../source-00-2.md#page-115)

</details>

[Back to questions](#pod-design-and-rollouts)

## Exercise 2

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#pod-design-2)

**Relabel nginx3 as v2 and annotate it with reason=canary.**

<details>
<summary>Show solution</summary>

Only two Pods should still match v1. The annotation records context without changing the selector.

```bash
kubectl label pod nginx3 app=v2 --overwrite
kubectl annotate pod nginx3 reason=canary
kubectl get pods -l app=v1
kubectl get pod nginx3 -o jsonpath='{.metadata.annotations.reason}'
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 48](../source-00-1.md#page-48)

</details>

[Back to questions](#pod-design-and-rollouts)

## Exercise 3

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#pod-design-3)

**Create frontend with two replicas, then scale it to four.**

<details>
<summary>Show solution</summary>

Check ready and available counts. Scaling alone does not create a new template revision.

```bash
kubectl create deployment frontend --image=nginx:1.26 --replicas=2
kubectl scale deploy/frontend --replicas=4
kubectl rollout status deploy/frontend
kubectl get deploy frontend
```

</details>

<details>
<summary>Related notes</summary>

- [C535 · FAST SCALING](../cards-28.md#card-11)
- [C567 · FAST DEPLOYMENT CREATION](../cards-30.md#card-3)
- [C568 · FAST SCALING](../cards-30.md#card-4)

[PDF 00 · p. 49](../source-00-1.md#page-49) · [PDF 00 · p. 535](../source-00-9.md#page-535) · [PDF 00 · p. 553](../source-00-9.md#page-553) · [PDF 13 · p. 7](../source-13.md#page-7)

</details>

[Back to questions](#pod-design-and-rollouts)

## Exercise 4

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#pod-design-4)

**A Deployment has no healthy Pods. Find where reconciliation stopped.**

<details>
<summary>Show solution</summary>

Follow Deployment to ReplicaSet to Pods. Check desired count, ReplicaSet events, admission failures, scheduling, container starts and readiness in order.

```bash
kubectl get deploy,rs,pods -l app=frontend
kubectl describe deployment frontend
kubectl describe rs -l app=frontend
```

</details>

<details>
<summary>Related notes</summary>

- [C083 · DEPLOYMENT EXISTS BUT NO PODS](../cards-04.md#card-19)
- [C084 · REPLICASET EXISTS BUT NO PODS](../cards-04.md#card-20)
- [C096 · REPLICASET KEEPS CREATING/DELETING PODS](../cards-05.md#card-12)
- [C174 · “FIX THE DEPLOYMENT”](../cards-09.md#card-10)
- [C398 · DEPLOYMENT DEBUG FLOW](../cards-21.md#card-14)
- [C439 · CHECK DEPLOYMENT FAST](../cards-23.md#card-15)
- [C565 · DEPLOYMENT = DESIRED STATE ENGINE](../cards-30.md#card-1)
- [C566 · REPLICASET RELATIONSHIP](../cards-30.md#card-2)
- [C576 · DEPLOYMENT DEBUG FLOW](../cards-30.md#card-12)
- [C584 · THE BIGGEST DEPLOYMENT SECRET](../cards-30.md#card-20)

[PDF 00 · p. 225](../source-00-4.md#page-225) · [PDF 00 · p. 235](../source-00-4.md#page-235) · [PDF 00 · p. 289](../source-00-5.md#page-289) · [PDF 00 · p. 451](../source-00-7.md#page-451)

</details>

[Back to questions](#pod-design-and-rollouts)

## Exercise 5

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#pod-design-5)

**Validate the relationship between Deployment selectors and Pod template labels.**

<details>
<summary>Show solution</summary>

Every matchLabel must appear in template metadata. An existing Deployment selector is immutable. Preserve it when editing template labels.

```yaml
selector:
  matchLabels: {app: frontend}
template:
  metadata:
    labels: {app: frontend, version: v2}
```

</details>

<details>
<summary>Related notes</summary>

- [C301 · WRONG SELECTOR IN DEPLOYMENT](../cards-16.md#card-17)
- [C582 · DEPLOYMENT LABELS ARE CRITICAL](../cards-30.md#card-18)

[PDF 00 · p. 6](../source-00-1.md#page-6) · [PDF 00 · p. 17](../source-00-1.md#page-17) · [PDF 00 · p. 313](../source-00-5.md#page-313) · [PDF 00 · p. 389](../source-00-6.md#page-389)

</details>

[Back to questions](#pod-design-and-rollouts)

## Exercise 6

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#pod-design-6)

**Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.**

<details>
<summary>Show solution</summary>

Confirm the actual container name before updating. Check the image again after rollback.

```bash
kubectl set image deployment/frontend nginx=nginx:1.27
kubectl rollout status deployment/frontend --timeout=90s
kubectl rollout history deployment/frontend
kubectl rollout undo deployment/frontend
kubectl rollout status deployment/frontend
kubectl get deploy frontend -o jsonpath='{.spec.template.spec.containers[*].image}'
```

</details>

<details>
<summary>Related notes</summary>

- [C030 · DEPLOYMENT UPDATE NOT WORKING](../cards-02.md#card-9)
- [C276 · k rollout status](../cards-15.md#card-12)
- [C277 · k rollout undo](../cards-15.md#card-13)
- [C459 · THE GRADER CHECKS ROLLING UPDATES](../cards-24.md#card-15)
- [C480 · “ROLLING UPDATE + ROLLBACK”](../cards-25.md#card-16)
- [C536 · FAST IMAGE UPDATE](../cards-28.md#card-12)
- [C543 · ROLLOUT COMMANDS](../cards-28.md#card-19)
- [C569 · FAST IMAGE UPDATE](../cards-30.md#card-5)
- [C570 · ROLLOUT STATUS](../cards-30.md#card-6)
- [C571 · ROLLBACK COMMAND](../cards-30.md#card-7)
- [C572 · ROLLOUT HISTORY](../cards-30.md#card-8)
- [C583 · FASTEST SAFE ROLLOUT FLOW](../cards-30.md#card-19)

[PDF 00 · p. 49](../source-00-1.md#page-49) · [PDF 00 · p. 126](../source-00-2.md#page-126) · [PDF 00 · p. 180](../source-00-3.md#page-180) · [PDF 00 · p. 373](../source-00-6.md#page-373)

</details>

[Back to questions](#pod-design-and-rollouts)

## Exercise 7

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#pod-design-7)

**Restore revision 2 from the retained rollout history.**

<details>
<summary>Show solution</summary>

Inspect revision 2 before restoring it. Substitute a revision present in your history.

```bash
kubectl rollout history deploy/frontend --revision=2
kubectl rollout undo deploy/frontend --to-revision=2
```

</details>

<details>
<summary>Related notes</summary>

- [C573 · SPECIFIC REVISION ROLLBACK](../cards-30.md#card-9)

[PDF 00 · p. 373](../source-00-6.md#page-373) · [PDF 00 · p. 392](../source-00-7.md#page-392) · [PDF 00 · p. 556](../source-00-9.md#page-556)

</details>

[Back to questions](#pod-design-and-rollouts)

## Exercise 8

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#pod-design-8)

**Allow one extra replica during rollout and require all desired replicas to stay available.**

<details>
<summary>Show solution</summary>

Set this Deployment strategy and configure meaningful readiness checks. Ensure spare capacity exists for the extra Pod.

```yaml
strategy:
  type: RollingUpdate
  rollingUpdate:
    maxSurge: 1
    maxUnavailable: 0
```

</details>

<details>
<summary>Related notes</summary>

- [C574 · ROLLING UPDATE STRATEGY](../cards-30.md#card-10)
- [C575 · READINESS PROBES CONTROL ROLLOUTS](../cards-30.md#card-11)
- [C579 · ZERO-DOWNTIME SECRET](../cards-30.md#card-15)

[PDF 00 · p. 556](../source-00-9.md#page-556) · [PDF 00 · p. 557](../source-00-9.md#page-557) · [PDF 00 · p. 559](../source-00-9.md#page-559)

</details>

[Back to questions](#pod-design-and-rollouts)

## Exercise 9

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#pod-design-9)

**Old replicas serve traffic while a new revision crashes. Find the failing version.**

<details>
<summary>Show solution</summary>

Inspect both ReplicaSets and their Pod template hashes. Check previous logs for a new Pod specifically and fix or revert that template.

```bash
kubectl get rs -l app=frontend
kubectl get pods -l app=frontend -L pod-template-hash
kubectl logs NEW_POD --previous
```

</details>

<details>
<summary>Related notes</summary>

- [C095 · DEPLOYMENT HAS AVAILABLE REPLICAS = 0](../cards-05.md#card-11)
- [C578 · CRASHLOOPBACKOFF DURING ROLLOUT](../cards-30.md#card-14)

[PDF 00 · p. 230](../source-00-4.md#page-230) · [PDF 00 · p. 235](../source-00-4.md#page-235) · [PDF 00 · p. 559](../source-00-9.md#page-559) · [PDF 00 · p. 560](../source-00-9.md#page-560)

</details>

[Back to questions](#pod-design-and-rollouts)

## Exercise 10

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#pod-design-10)

**Batch an image update and environment change into one rollout.**

<details>
<summary>Show solution</summary>

Pause first and resume after both edits. Check the resulting revision and availability.

```bash
kubectl rollout pause deploy/frontend
kubectl set image deploy/frontend nginx=nginx:1.27
kubectl set env deploy/frontend MODE=study
kubectl rollout resume deploy/frontend
kubectl rollout status deploy/frontend
```

</details>

<details>
<summary>Related notes</summary>

- [C580 · kubectl rollout pause](../cards-30.md#card-16)

[PDF 00 · p. 49](../source-00-1.md#page-49) · [PDF 00 · p. 50](../source-00-1.md#page-50) · [PDF 00 · p. 560](../source-00-9.md#page-560) · [PDF 02 · p. 3](../source-02.md#page-3)

</details>

[Back to questions](#pod-design-and-rollouts)

[Choose another topic](../patterns.md)
