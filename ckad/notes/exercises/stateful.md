[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# StatefulSets and DaemonSets

[Run applications · Practice this topic](https://mohamedalighouma.github.io/ckad/cards/#stateful) · [All study paths](../patterns.md)

- [A node agent is missing on one node. Decide whether the DaemonSet should cover it.](#exercise-1)
- [Predict the first two Pod names and stable DNS names for StatefulSet db with governing Service peers in dev.](#exercise-2)
- [Give each replica a 1 GiB claim. Which claim should the replacement of db-0 reuse?](#exercise-3)
- [db-1 never appears while db-0 is unready. Explain the effect of Pod management policy.](#exercise-4)
- [A StatefulSet template changed but existing Pods keep the old image. Why?](#exercise-5)

## Exercise 1

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#stateful-1)

**A node agent is missing on one node. Decide whether the DaemonSet should cover it.**

<details>
<summary>Show solution</summary>

Compare desired and ready counts with eligible nodes. Check selectors, affinity, taints, tolerations and the node’s availability.

```bash
kubectl get ds -o wide
kubectl describe ds agent
kubectl get pods -o wide
kubectl describe node worker
```

</details>

<details>
<summary>Related notes</summary>

- [C037 · DAEMONSET QUESTIONS](../cards-02.md#card-16)

[PDF 00 · p. 47](../source-00-1.md#page-47) · [PDF 00 · p. 60](../source-00-1.md#page-60) · [PDF 00 · p. 187](../source-00-3.md#page-187) · [PDF 00 · p. 468](../source-00-8.md#page-468)

</details>

[Back to questions](#statefulsets-and-daemonsets)

## Exercise 2

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#stateful-2)

**Predict the first two Pod names and stable DNS names for StatefulSet db with governing Service peers in dev.**

<details>
<summary>Show solution</summary>

With default ordinals expect db-0 and db-1. The governing headless Service supplies the DNS domain. Check readiness if records are absent.

```bash
kubectl -n dev get sts db -o jsonpath='{.spec.serviceName}'
kubectl -n dev get svc peers
kubectl -n dev exec client -- nslookup db-0.peers.dev.svc.cluster.local
```

</details>

<details>
<summary>Related notes</summary>

- [C038 · STATEFULSET QUESTIONS](../cards-02.md#card-17)
- [C905 · STATEFULSET = STATEFUL APPLICATIONS](../cards-49.md#card-1)
- [C906 · STABLE POD NAMES](../cards-49.md#card-2)
- [C910 · HEADLESS SERVICE REQUIREMENT](../cards-49.md#card-6)
- [C911 · STABLE DNS NAMES](../cards-49.md#card-7)
- [C920 · SERVICE + STATEFULSET RELATIONSHIP](../cards-49.md#card-16)
- [C924 · THE BIGGEST STATEFULSET SECRET](../cards-49.md#card-20)

[PDF 00 · p. 187](../source-00-3.md#page-187) · [PDF 00 · p. 569](../source-00-9.md#page-569) · [PDF 00 · p. 758](../source-00-12.md#page-758) · [PDF 00 · p. 759](../source-00-12.md#page-759)

</details>

[Back to questions](#statefulsets-and-daemonsets)

## Exercise 3

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#stateful-3)

**Give each replica a 1 GiB claim. Which claim should the replacement of db-0 reuse?**

<details>
<summary>Show solution</summary>

Under StatefulSet spec, use the template below and mount data in the Pod template. Expect data-db-0. Check retention policy before scaling down or removing the workload.

```yaml
volumeClaimTemplates:
  - metadata: {name: data}
    spec:
      accessModes: [ReadWriteOnce]
      resources:
        requests: {storage: 1Gi}
```

</details>

<details>
<summary>Related notes</summary>

- [C907 · STABLE STORAGE](../cards-49.md#card-3)
- [C912 · VOLUMECLAIMTEMPLATES](../cards-49.md#card-8)
- [C916 · DELETING PODS](../cards-49.md#card-12)
- [C923 · VERIFYING STATEFULSET STORAGE](../cards-49.md#card-19)

[PDF 00 · p. 759](../source-00-12.md#page-759) · [PDF 00 · p. 762](../source-00-12.md#page-762) · [PDF 00 · p. 764](../source-00-12.md#page-764) · [PDF 00 · p. 767](../source-00-12.md#page-767)

</details>

[Back to questions](#statefulsets-and-daemonsets)

## Exercise 4

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#stateful-4)

**db-1 never appears while db-0 is unready. Explain the effect of Pod management policy.**

<details>
<summary>Show solution</summary>

OrderedReady creates lower ordinals first and scales down in reverse order. Parallel relaxes ordering during scaling. Inspect the first blocked Pod and claim.

```bash
kubectl get sts db -o yaml
kubectl describe pod db-0
kubectl get pvc
```

</details>

<details>
<summary>Related notes</summary>

- [C908 · ORDERED STARTUP](../cards-49.md#card-4)
- [C909 · ORDERED TERMINATION](../cards-49.md#card-5)
- [C913 · FAST STATEFULSET DEBUG FLOW](../cards-49.md#card-9)
- [C915 · SCALING DIFFERENCE](../cards-49.md#card-11)
- [C918 · PARALLEL POD MANAGEMENT](../cards-49.md#card-14)
- [C921 · FASTEST STATEFULSET TROUBLESHOOTING MINDSET](../cards-49.md#card-17)
- [C922 · MOST COMMON STATEFULSET EXAM TRAPS](../cards-49.md#card-18)

[PDF 00 · p. 760](../source-00-12.md#page-760) · [PDF 00 · p. 762](../source-00-12.md#page-762) · [PDF 00 · p. 763](../source-00-12.md#page-763) · [PDF 00 · p. 765](../source-00-12.md#page-765)

</details>

[Back to questions](#statefulsets-and-daemonsets)

## Exercise 5

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#stateful-5)

**A StatefulSet template changed but existing Pods keep the old image. Why?**

<details>
<summary>Show solution</summary>

Check OnDelete versus RollingUpdate and any rolling update partition. Inspect current and update revisions before planning a replacement.

```bash
kubectl get sts db -o jsonpath='{.spec.updateStrategy} {.status.currentRevision} {.status.updateRevision}'
```

</details>

<details>
<summary>Related notes</summary>

- [C917 · STATEFULSET UPDATE STRATEGY](../cards-49.md#card-13)

[PDF 00 · p. 764](../source-00-12.md#page-764)

</details>

[Back to questions](#statefulsets-and-daemonsets)

[Choose another topic](../patterns.md)
