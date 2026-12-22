[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Permissions and identity

- [Create an identity for a workload and check the identity it actually uses.](#exercise-1)
- [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](#exercise-2)
- [Access is denied despite a RoleBinding. Match the effective subject to the grant.](#exercise-3)
- [Reuse one ClusterRole in two namespaces without granting cluster-wide access.](#exercise-4)
- [Write a rule to watch Deployments and compare it with a rule for Pods.](#exercise-5)
- [Limit a workload to reading a single named Secret without list or watch.](#exercise-6)
- [Check for a projected service account token without revealing it. Disable automatic mounting for an app that does not need the API.](#exercise-7)
- [Permit viewing Pod logs without granting permission to run commands in Pods.](#exercise-8)

## Exercise 1

**Create an identity for a workload and check the identity it actually uses.**

<details>
<summary>Show solution</summary>

Set serviceAccountName on the Pod spec, or on spec.template.spec for a Deployment. Recheck the new Pod.

```bash
kubectl create sa reader
kubectl get pod web -o jsonpath='{.spec.serviceAccountName}'
```

```yaml
serviceAccountName: reader
```

</details>

<details>
<summary>Related notes</summary>

[C086](../cards-05.md#card-2) · [C155](../cards-08.md#card-11) · [C175](../cards-09.md#card-11) · [C625](../cards-34.md#card-1) · [C633](../cards-34.md#card-9) · [C640](../cards-34.md#card-16) · [PDF 00 · p. 60](../source-00-1.md#page-60) · [PDF 00 · p. 96](../source-00-2.md#page-96) · [PDF 00 · p. 108](../source-00-2.md#page-108) · [PDF 00 · p. 109](../source-00-2.md#page-109)

</details>

[Back to questions](#permissions-and-identity)

## Exercise 2

**Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.**

<details>
<summary>Show solution</summary>

Run in an existing dev namespace with impersonation permission. If the negative check succeeds, inspect other grants. A Forbidden message mentioning quota needs a different fix.

```bash
kubectl -n dev create sa reader
kubectl -n dev create role pod-read --verb=get,list --resource=pods
kubectl -n dev create rolebinding reader-access --role=pod-read --serviceaccount=dev:reader
kubectl auth can-i list pods -n dev --as=system:serviceaccount:dev:reader
kubectl auth can-i delete pods -n dev --as=system:serviceaccount:dev:reader
```

</details>

<details>
<summary>Related notes</summary>

[C011](../cards-01.md#card-11) · [C058](../cards-03.md#card-14) · [C124](../cards-06.md#card-20) · [C143](../cards-07.md#card-19) · [C168](../cards-09.md#card-4) · [C213](../cards-12.md#card-9) · [C241](../cards-13.md#card-17) · [C254](../cards-14.md#card-10) · [C262](../cards-14.md#card-18) · [C268](../cards-15.md#card-4) · [C331](../cards-18.md#card-7) · [C353](../cards-19.md#card-9) · [C383](../cards-20.md#card-19) · [C388](../cards-21.md#card-4) · [C434](../cards-23.md#card-10) · [C453](../cards-24.md#card-9) · [C473](../cards-25.md#card-9) · [C478](../cards-25.md#card-14) · [C626](../cards-34.md#card-2) · [C629](../cards-34.md#card-5) · [C630](../cards-34.md#card-6) · [C631](../cards-34.md#card-7) · [C634](../cards-34.md#card-10) · [C641](../cards-34.md#card-17) · [C643](../cards-34.md#card-19) · [C644](../cards-34.md#card-20) · [PDF 00 · p. 320](../source-00-5.md#page-320) · [PDF 00 · p. 95](../source-00-2.md#page-95) · [PDF 00 · p. 99](../source-00-2.md#page-99) · [PDF 00 · p. 100](../source-00-2.md#page-100)

</details>

[Back to questions](#permissions-and-identity)

## Exercise 3

**Access is denied despite a RoleBinding. Match the effective subject to the grant.**

<details>
<summary>Show solution</summary>

Check the binding namespace, subject namespace, roleRef, API group, resource and verb. A RoleBinding in dev grants access in dev even if its subject is from another namespace.

```bash
kubectl -n dev get rolebinding reader-access -o yaml
kubectl -n dev get role pod-read -o yaml
```

</details>

<details>
<summary>Related notes</summary>

[C109](../cards-06.md#card-5) · [C130](../cards-07.md#card-6) · [C194](../cards-10.md#card-10) · [C295](../cards-16.md#card-11) · [C501](../cards-26.md#card-17) · [C632](../cards-34.md#card-8) · [PDF 00 · p. 95](../source-00-2.md#page-95) · [PDF 00 · p. 99](../source-00-2.md#page-99) · [PDF 00 · p. 100](../source-00-2.md#page-100) · [PDF 00 · p. 102](../source-00-2.md#page-102)

</details>

[Back to questions](#permissions-and-identity)

## Exercise 4

**Reuse one ClusterRole in two namespaces without granting cluster-wide access.**

<details>
<summary>Show solution</summary>

Create a separate RoleBinding in each target namespace referring to the existing ClusterRole. A ClusterRoleBinding instead grants across its cluster scope.

```bash
kubectl -n dev create rolebinding shared-reader --clusterrole=pod-reader --serviceaccount=dev:reader
kubectl -n test create rolebinding shared-reader --clusterrole=pod-reader --serviceaccount=dev:reader
```

</details>

<details>
<summary>Related notes</summary>

[C627](../cards-34.md#card-3) · [C628](../cards-34.md#card-4) · [C638](../cards-34.md#card-14) · [PDF 00 · p. 316](../source-00-5.md#page-316) · [PDF 00 · p. 95](../source-00-2.md#page-95) · [PDF 00 · p. 100](../source-00-2.md#page-100) · [PDF 00 · p. 101](../source-00-2.md#page-101)

</details>

[Back to questions](#permissions-and-identity)

## Exercise 5

**Write a rule to watch Deployments and compare it with a rule for Pods.**

<details>
<summary>Show solution</summary>

Deployments use apps. Pods use the empty core API group. get reads one resource, list reads a collection and watch streams changes.

```yaml
rules:
  - apiGroups: ["apps"]
    resources: ["deployments"]
    verbs: ["get", "list", "watch"]
  - apiGroups: [""]
    resources: ["pods"]
    verbs: ["get"]
```

</details>

<details>
<summary>Related notes</summary>

[C635](../cards-34.md#card-11) · [C636](../cards-34.md#card-12) · [PDF 00 · p. 97](../source-00-2.md#page-97) · [PDF 00 · p. 98](../source-00-2.md#page-98) · [PDF 00 · p. 101](../source-00-2.md#page-101) · [PDF 00 · p. 103](../source-00-2.md#page-103)

</details>

[Back to questions](#permissions-and-identity)

## Exercise 6

**Limit a workload to reading a single named Secret without list or watch.**

<details>
<summary>Show solution</summary>

Use a namespaced Role with resourceNames. Check for additional bindings that might broaden access.

```yaml
rules:
  - apiGroups: [""]
    resources: ["secrets"]
    resourceNames: ["demo"]
    verbs: ["get"]
```

</details>

<details>
<summary>Related notes</summary>

[C637](../cards-34.md#card-13) · [C642](../cards-34.md#card-18) · [C938](../cards-50.md#card-14) · [PDF 00 · p. 97](../source-00-2.md#page-97) · [PDF 00 · p. 98](../source-00-2.md#page-98) · [PDF 00 · p. 103](../source-00-2.md#page-103) · [PDF 00 · p. 104](../source-00-2.md#page-104)

</details>

[Back to questions](#permissions-and-identity)

## Exercise 7

**Check for a projected service account token without revealing it. Disable automatic mounting for an app that does not need the API.**

<details>
<summary>Show solution</summary>

Test for the file without printing its contents. Set automountServiceAccountToken on the Pod spec and recreate the workload.

```bash
kubectl exec web -- test -f /var/run/secrets/kubernetes.io/serviceaccount/token
```

```yaml
automountServiceAccountToken: false
```

</details>

<details>
<summary>Related notes</summary>

[C110](../cards-06.md#card-6) · [C639](../cards-34.md#card-15) · [PDF 00 · p. 227](../source-00-4.md#page-227) · [PDF 00 · p. 245](../source-00-4.md#page-245) · [PDF 00 · p. 246](../source-00-4.md#page-246) · [PDF 00 · p. 603](../source-00-10.md#page-603)

</details>

[Back to questions](#permissions-and-identity)

## Exercise 8

**Permit viewing Pod logs without granting permission to run commands in Pods.**

<details>
<summary>Show solution</summary>

Use the pods/log subresource with get. A client may also need get on pods. Do not grant pods/exec for log viewing.

```yaml
rules:
  - apiGroups: [""]
    resources: ["pods", "pods/log"]
    verbs: ["get"]
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 101](../source-00-2.md#page-101) · [PDF 00 · p. 97](../source-00-2.md#page-97) · [PDF 00 · p. 98](../source-00-2.md#page-98) · [PDF 00 · p. 104](../source-00-2.md#page-104)

</details>

[Back to questions](#permissions-and-identity)

[Next topic →](security.md)
