[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Helm and Kustomize

[Secure and package · Practice this topic](https://mohamedalighouma.github.io/ckad/cards/#packaging) · [All study paths](../patterns.md)

- [Install a local chart as release demo in dev and locate it across namespaces.](#exercise-1)
- [A chart cannot be found. Separate a missing repository from a wrong version.](#exercise-2)
- [Apply a values file while overriding only replicaCount. Verify the effective value.](#exercise-3)
- [Recover a Helm release using a known working revision.](#exercise-4)
- [Helm reports deployed but the app is unavailable. Find the failing layer.](#exercise-5)
- [Design two environments sharing a base without copying the Deployment.](#exercise-6)
- [An overlay appears to have no effect. Preview the intended directory and apply only its rendered output.](#exercise-7)
- [Change nginx’s image tag and set two replicas in an overlay.](#exercise-8)
- [Add a team label without rewriting existing selectors.](#exercise-9)
- [Patch one container by name without replacing a sibling container.](#exercise-10)
- [Replace a specific scalar using a JSON patch in an overlay.](#exercise-11)

## Exercise 1

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-1)

**Install a local chart as release demo in dev and locate it across namespaces.**

<details>
<summary>Show solution</summary>

The chart is the package. A release is a named installation with a namespace and history. Use a trusted local practice chart.

```bash
helm show chart ./chart
helm install demo ./chart -n dev --create-namespace
helm list -A
```

</details>

<details>
<summary>Related notes</summary>

- [C018 · HELM](../cards-01.md#card-18)
- [C805 · HELM = KUBERNETES PACKAGE MANAGER](../cards-44.md#card-1)
- [C806 · CHART = TEMPLATE PACKAGE](../cards-44.md#card-2)
- [C807 · RELEASE = INSTALLED CHART](../cards-44.md#card-3)
- [C808 · THE MOST IMPORTANT HELM COMMAND](../cards-44.md#card-4)
- [C809 · FAST HELM INSTALL](../cards-44.md#card-5)
- [C822 · NAMESPACE ISSUES](../cards-44.md#card-18)

[PDF 00 · p. 151](../source-00-3.md#page-151) · [PDF 00 · p. 705](../source-00-11.md#page-705) · [PDF 00 · p. 706](../source-00-11.md#page-706) · [PDF 00 · p. 707](../source-00-11.md#page-707)

</details>

[Back to questions](#helm-and-kustomize)

## Exercise 2

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-2)

**A chart cannot be found. Separate a missing repository from a wrong version.**

<details>
<summary>Show solution</summary>

Inspect configured aliases, refresh indexes, then compare available versions with the requested chart.

```bash
helm repo list
helm repo update
helm search repo demo --versions
```

</details>

<details>
<summary>Related notes</summary>

- [C820 · HELM REPOS](../cards-44.md#card-16)
- [C821 · CHART NOT FOUND ERRORS](../cards-44.md#card-17)

[PDF 00 · p. 713](../source-00-11.md#page-713) · [PDF 00 · p. 714](../source-00-11.md#page-714)

</details>

[Back to questions](#helm-and-kustomize)

## Exercise 3

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-3)

**Apply a values file while overriding only replicaCount. Verify the effective value.**

<details>
<summary>Show solution</summary>

Check the chart supports that key. Inspect non-sensitive lab values and confirm the resulting replica count.

```bash
helm upgrade demo ./chart -n dev -f values.yaml --set replicaCount=3
helm get values demo -n dev
kubectl -n dev get deploy
```

</details>

<details>
<summary>Related notes</summary>

- [C087 · HELM QUESTIONS](../cards-05.md#card-3)
- [C812 · HELM UPGRADE](../cards-44.md#card-8)
- [C815 · VALUES FILES](../cards-44.md#card-11)
- [C816 · --set SPEED HACK](../cards-44.md#card-12)
- [C817 · VERIFYING VALUES APPLIED](../cards-44.md#card-13)

[PDF 00 · p. 228](../source-00-4.md#page-228) · [PDF 00 · p. 709](../source-00-11.md#page-709) · [PDF 00 · p. 710](../source-00-11.md#page-710) · [PDF 00 · p. 711](../source-00-11.md#page-711)

</details>

[Back to questions](#helm-and-kustomize)

## Exercise 4

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-4)

**Recover a Helm release using a known working revision.**

<details>
<summary>Show solution</summary>

Read the history first and choose an existing revision. Verify release and workload health afterward.

```bash
helm history demo -n dev
helm rollback demo 1 -n dev --wait
helm status demo -n dev
```

</details>

<details>
<summary>Related notes</summary>

- [C813 · HELM ROLLBACK](../cards-44.md#card-9)
- [C814 · HELM HISTORY](../cards-44.md#card-10)

[PDF 00 · p. 228](../source-00-4.md#page-228) · [PDF 00 · p. 705](../source-00-11.md#page-705) · [PDF 00 · p. 709](../source-00-11.md#page-709) · [PDF 00 · p. 710](../source-00-11.md#page-710)

</details>

[Back to questions](#helm-and-kustomize)

## Exercise 5

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-5)

**Helm reports deployed but the app is unavailable. Find the failing layer.**

<details>
<summary>Show solution</summary>

Inspect rendered resources and the actual workload. Release status alone cannot prove application readiness. Avoid exposing Secret data when reviewing manifests.

```bash
helm status demo -n dev
kubectl -n dev get deploy,po,svc
kubectl -n dev get events --sort-by=.metadata.creationTimestamp
```

</details>

<details>
<summary>Related notes</summary>

- [C156 · THE “HELM ISSUE” REFLEX](../cards-08.md#card-12)
- [C810 · VERIFY HELM RESOURCES](../cards-44.md#card-6)
- [C811 · HELM STATUS](../cards-44.md#card-7)
- [C818 · HELM DEBUG FLOW](../cards-44.md#card-14)
- [C819 · HELM FAILURES ARE USUALLY NORMAL K8S FAILURES](../cards-44.md#card-15)
- [C823 · FASTEST HELM TROUBLESHOOTING MINDSET](../cards-44.md#card-19)
- [C824 · THE BIGGEST HELM SECRET](../cards-44.md#card-20)

[PDF 00 · p. 276](../source-00-5.md#page-276) · [PDF 00 · p. 708](../source-00-11.md#page-708) · [PDF 00 · p. 712](../source-00-11.md#page-712) · [PDF 00 · p. 714](../source-00-11.md#page-714)

</details>

[Back to questions](#helm-and-kustomize)

## Exercise 6

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-6)

**Design two environments sharing a base without copying the Deployment.**

<details>
<summary>Show solution</summary>

Use one base with resources and two overlay directories with their own kustomization.yaml. Kustomize transforms manifests while Helm renders chart templates. This example belongs in overlays/dev.

```yaml
resources:
  - ../../base
namePrefix: dev-
```

</details>

<details>
<summary>Related notes</summary>

- [C825 · KUSTOMIZE = YAML CUSTOMIZATION](../cards-45.md#card-1)
- [C826 · BASE VS OVERLAY](../cards-45.md#card-2)
- [C827 · THE MOST IMPORTANT FILE](../cards-45.md#card-3)
- [C830 · COMMON KUSTOMIZE STRUCTURE](../cards-45.md#card-6)
- [C841 · KUSTOMIZE VS HELM](../cards-45.md#card-17)

[PDF 00 · p. 716](../source-00-12.md#page-716) · [PDF 00 · p. 717](../source-00-12.md#page-717) · [PDF 00 · p. 718](../source-00-12.md#page-718) · [PDF 00 · p. 723](../source-00-12.md#page-723)

</details>

[Back to questions](#helm-and-kustomize)

## Exercise 7

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-7)

**An overlay appears to have no effect. Preview the intended directory and apply only its rendered output.**

<details>
<summary>Show solution</summary>

Inspect names, resource paths, target matches and namespace. Review the diff before applying the same directory.

```bash
kubectl kustomize overlays/dev
kubectl diff -k overlays/dev
kubectl apply -k overlays/dev
```

</details>

<details>
<summary>Related notes</summary>

- [C828 · PREVIEW BEFORE APPLYING](../cards-45.md#card-4)
- [C829 · APPLY KUSTOMIZE](../cards-45.md#card-5)
- [C837 · KUSTOMIZE DEBUG FLOW](../cards-45.md#card-13)
- [C838 · BIGGEST KUSTOMIZE TRAP](../cards-45.md#card-14)
- [C839 · OVERLAY DEBUGGING](../cards-45.md#card-15)
- [C842 · FASTEST KUSTOMIZE TROUBLESHOOTING MINDSET](../cards-45.md#card-18)
- [C843 · MOST COMMON KUSTOMIZE EXAM TRAPS](../cards-45.md#card-19)
- [C844 · THE BIGGEST KUSTOMIZE SECRET](../cards-45.md#card-20)

[PDF 00 · p. 717](../source-00-12.md#page-717) · [PDF 00 · p. 718](../source-00-12.md#page-718) · [PDF 00 · p. 721](../source-00-12.md#page-721) · [PDF 00 · p. 722](../source-00-12.md#page-722)

</details>

[Back to questions](#helm-and-kustomize)

## Exercise 8

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-8)

**Change nginx’s image tag and set two replicas in an overlay.**

<details>
<summary>Show solution</summary>

Use the base image name and Deployment name as matching keys. Confirm the rendered template and count.

```yaml
images:
  - name: nginx
    newTag: "1.27"
replicas:
  - name: web
    count: 2
```

</details>

<details>
<summary>Related notes</summary>

- [C831 · IMAGE OVERRIDES](../cards-45.md#card-7)
- [C832 · REPLICA OVERRIDES](../cards-45.md#card-8)

[PDF 00 · p. 126](../source-00-2.md#page-126) · [PDF 00 · p. 719](../source-00-12.md#page-719) · [PDF 07 · p. 15](../source-07.md#page-15)

</details>

[Back to questions](#helm-and-kustomize)

## Exercise 9

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-9)

**Add a team label without rewriting existing selectors.**

<details>
<summary>Show solution</summary>

Use the labels transformer and inspect both selectors and template labels in the rendered output.

```yaml
labels:
  - pairs: {team: platform}
    includeSelectors: false
    includeTemplates: true
```

</details>

<details>
<summary>Related notes</summary>

- [C833 · COMMONLABELS](../cards-45.md#card-9)
- [C840 · LABEL SELECTOR SIDE EFFECTS](../cards-45.md#card-16)

[PDF 00 · p. 720](../source-00-12.md#page-720) · [PDF 00 · p. 723](../source-00-12.md#page-723) · [PDF 13 · p. 9](../source-13.md#page-9)

</details>

[Back to questions](#helm-and-kustomize)

## Exercise 10

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-10)

**Patch one container by name without replacing a sibling container.**

<details>
<summary>Show solution</summary>

This strategic merge patch targets a Deployment by name and the container by its merge key. Reference the patch file from kustomization.yaml under patches.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: {name: web}
spec:
  template:
    spec:
      containers:
        - name: app
          image: nginx:alpine
```

</details>

<details>
<summary>Related notes</summary>

- [C834 · PATCHES ARE THE CORE POWER](../cards-45.md#card-10)
- [C835 · STRATEGIC MERGE PATCH](../cards-45.md#card-11)

[PDF 00 · p. 6](../source-00-1.md#page-6) · [PDF 00 · p. 720](../source-00-12.md#page-720) · [PDF 00 · p. 721](../source-00-12.md#page-721) · [PDF 13 · p. 5](../source-13.md#page-5)

</details>

[Back to questions](#helm-and-kustomize)

## Exercise 11

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#packaging-11)

**Replace a specific scalar using a JSON patch in an overlay.**

<details>
<summary>Show solution</summary>

The replace operation requires an existing path. Verify the rendered object matches only web.

```yaml
patches:
  - target: {kind: Deployment, name: web}
    patch: |-
      - op: replace
        path: /spec/replicas
        value: 3
```

</details>

<details>
<summary>Related notes</summary>

- [C836 · JSON PATCH](../cards-45.md#card-12)

[PDF 00 · p. 721](../source-00-12.md#page-721)

</details>

[Back to questions](#helm-and-kustomize)

[Choose another topic](../patterns.md)
