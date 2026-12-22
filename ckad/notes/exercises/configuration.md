[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Configuration and Secrets

- [Create a ConfigMap with one literal and one file. Check the generated keys.](#exercise-1)
- [Expose ConfigMap key MODE as APP_MODE and set a separate literal LOG_LEVEL.](#exercise-2)
- [Import all environment-compatible keys from settings with a prefix.](#exercise-3)
- [An expected environment variable is absent. Check the actual key, source and container.](#exercise-4)
- [A ConfigMap was edited but the app still uses old values. Choose the refresh method.](#exercise-5)
- [Create a Secret from a local test file and confirm the key exists without printing its value.](#exercise-6)
- [Inject only key from the demo Secret into an environment variable.](#exercise-7)
- [A required Secret key is missing or the projected file is empty. Locate the mismatch.](#exercise-8)
- [Mount a ConfigMap as files. Where does app.conf appear?](#exercise-9)
- [Mount the demo Secret read-only at /etc/demo.](#exercise-10)
- [Decode the harmless sample key and compare it with its input without printing the content.](#exercise-11)
- [Create two ConfigMaps from the same .env file. Make one key per line in the first and one key for the whole file in the second.](#exercise-12)
- [Project a single ConfigMap key into a different filename without changing the source.](#exercise-13)

## Exercise 1

**Create a ConfigMap with one literal and one file. Check the generated keys.**

<details>
<summary>Show solution</summary>

The explicit filename determines the key. Use configuration for non-sensitive values.

```bash
kubectl create configmap settings --from-literal=MODE=study --from-file=app.conf=./app.conf
kubectl describe cm settings
```

</details>

<details>
<summary>Related notes</summary>

[C012](../cards-01.md#card-12) · [C165](../cards-09.md#card-1) · [C248](../cards-14.md#card-4) · [C467](../cards-25.md#card-3) · [PDF 00 · p. 607](../source-00-10.md#page-607) · [PDF 00 · p. 606](../source-00-10.md#page-606) · [PDF 00 · p. 54](../source-00-1.md#page-54) · [PDF 00 · p. 64](../source-00-1.md#page-64)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 2

**Expose ConfigMap key MODE as APP_MODE and set a separate literal LOG_LEVEL.**

<details>
<summary>Show solution</summary>

Place env under the container. Check the running process after rollout.

```yaml
env:
  - name: LOG_LEVEL
    value: info
  - name: APP_MODE
    valueFrom:
      configMapKeyRef: {name: settings, key: MODE}
```

</details>

<details>
<summary>Related notes</summary>

[C365](../cards-20.md#card-1) · [C547](../cards-29.md#card-3) · [C548](../cards-29.md#card-4) · [PDF 00 · p. 608](../source-00-10.md#page-608) · [PDF 00 · p. 54](../source-00-1.md#page-54) · [PDF 00 · p. 79](../source-00-2.md#page-79) · [PDF 00 · p. 81](../source-00-2.md#page-81)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 3

**Import all environment-compatible keys from settings with a prefix.**

<details>
<summary>Show solution</summary>

envFrom imports the set. A prefix reduces name collisions.

```yaml
envFrom:
  - prefix: APP_
    configMapRef: {name: settings}
```

</details>

<details>
<summary>Related notes</summary>

[C366](../cards-20.md#card-2) · [C550](../cards-29.md#card-6) · [PDF 00 · p. 609](../source-00-10.md#page-609) · [PDF 00 · p. 271](../source-00-5.md#page-271) · [PDF 00 · p. 430](../source-00-7.md#page-430) · [PDF 00 · p. 543](../source-00-9.md#page-543)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 4

**An expected environment variable is absent. Check the actual key, source and container.**

<details>
<summary>Show solution</summary>

Compare case-sensitive key names with the Pod spec and inspect only the intended variable. Missing nonoptional references can prevent startup.

```bash
kubectl get cm settings -o yaml
kubectl describe pod web
kubectl exec web -c app -- printenv APP_MODE
```

</details>

<details>
<summary>Related notes</summary>

[C028](../cards-02.md#card-7) · [C073](../cards-04.md#card-9) · [C125](../cards-07.md#card-1) · [C147](../cards-08.md#card-3) · [C184](../cards-09.md#card-20) · [C215](../cards-12.md#card-11) · [C457](../cards-24.md#card-13) · [C688](../cards-38.md#card-4) · [PDF 00 · p. 616](../source-00-10.md#page-616) · [PDF 00 · p. 612](../source-00-10.md#page-612) · [PDF 00 · p. 612](../source-00-10.md#page-612) · [PDF 00 · p. 82](../source-00-2.md#page-82)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 5

**A ConfigMap was edited but the app still uses old values. Choose the refresh method.**

<details>
<summary>Show solution</summary>

Environment variables need new containers. Regular projected files refresh eventually, but the application must reread them. A subPath mount does not receive live updates.

```bash
kubectl rollout restart deploy/web
kubectl rollout status deploy/web
```

</details>

<details>
<summary>Related notes</summary>

[C102](../cards-05.md#card-18) · [PDF 00 · p. 613](../source-00-10.md#page-613) · [PDF 00 · p. 240](../source-00-4.md#page-240) · [PDF 00 · p. 606](../source-00-10.md#page-606) · [PDF 02 · p. 3](../source-02.md#page-3)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 6

**Create a Secret from a local test file and confirm the key exists without printing its value.**

<details>
<summary>Show solution</summary>

Use an expendable file. Base64 is reversible encoding. Avoid displaying actual credentials.

```bash
kubectl create secret generic demo --from-file=key=./sample.txt
kubectl describe secret demo
```

</details>

<details>
<summary>Related notes</summary>

[C013](../cards-01.md#card-13) · [C166](../cards-09.md#card-2) · [C249](../cards-14.md#card-5) · [C468](../cards-25.md#card-4) · [PDF 00 · p. 608](../source-00-10.md#page-608) · [PDF 00 · p. 607](../source-00-10.md#page-607) · [PDF 00 · p. 55](../source-00-1.md#page-55) · [PDF 00 · p. 64](../source-00-1.md#page-64)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 7

**Inject only key from the demo Secret into an environment variable.**

<details>
<summary>Show solution</summary>

Reference a single key. Rotate by refreshing the workload after the Secret changes.

```yaml
env:
  - name: APP_KEY
    valueFrom:
      secretKeyRef: {name: demo, key: key}
```

</details>

<details>
<summary>Related notes</summary>

[C057](../cards-03.md#card-13) · [C103](../cards-05.md#card-19) · [C549](../cards-29.md#card-5) · [PDF 00 · p. 614](../source-00-10.md#page-614) · [PDF 00 · p. 609](../source-00-10.md#page-609) · [PDF 00 · p. 56](../source-00-1.md#page-56) · [PDF 00 · p. 204](../source-00-4.md#page-204)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 8

**A required Secret key is missing or the projected file is empty. Locate the mismatch.**

<details>
<summary>Show solution</summary>

Check namespace, Secret name, exact key spelling, optional flags and items mapping. Test file size without exposing the value.

```bash
kubectl describe secret demo
kubectl describe pod web
kubectl exec web -- test -s /etc/demo/key
```

</details>

<details>
<summary>Related notes</summary>

[C029](../cards-02.md#card-8) · [C072](../cards-04.md#card-8) · [C126](../cards-07.md#card-2) · [C148](../cards-08.md#card-4) · [C183](../cards-09.md#card-19) · [C214](../cards-12.md#card-10) · [C289](../cards-16.md#card-5) · [C400](../cards-21.md#card-16) · [C499](../cards-26.md#card-15) · [C689](../cards-38.md#card-5) · [PDF 00 · p. 615](../source-00-10.md#page-615) · [PDF 00 · p. 615](../source-00-10.md#page-615) · [PDF 00 · p. 613](../source-00-10.md#page-613) · [PDF 00 · p. 91](../source-00-2.md#page-91)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 9

**Mount a ConfigMap as files. Where does app.conf appear?**

<details>
<summary>Show solution</summary>

Merge these Pod spec fields. Each selected key becomes a file under the mount path, here /etc/settings/app.conf.

```yaml
volumes:
  - name: config
    configMap: {name: settings}
containers:
  - name: app
    image: nginx:alpine
    volumeMounts:
      - {name: config, mountPath: /etc/settings}
```

</details>

<details>
<summary>Related notes</summary>

[C056](../cards-03.md#card-12) · [C250](../cards-14.md#card-6) · [C367](../cards-20.md#card-3) · [C551](../cards-29.md#card-7) · [C594](../cards-32.md#card-10) · [C855](../cards-46.md#card-11) · [PDF 00 · p. 610](../source-00-10.md#page-610) · [PDF 00 · p. 55](../source-00-1.md#page-55) · [PDF 00 · p. 79](../source-00-2.md#page-79) · [PDF 00 · p. 84](../source-00-2.md#page-84)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 10

**Mount the demo Secret read-only at /etc/demo.**

<details>
<summary>Show solution</summary>

Use secretName for the Secret volume and reference the volume name in the mount.

```yaml
volumes:
  - name: credentials
    secret: {secretName: demo}
containers:
  - name: app
    image: nginx:alpine
    volumeMounts:
      - {name: credentials, mountPath: /etc/demo, readOnly: true}
```

</details>

<details>
<summary>Related notes</summary>

[C368](../cards-20.md#card-4) · [C552](../cards-29.md#card-8) · [C595](../cards-32.md#card-11) · [C596](../cards-32.md#card-12) · [C857](../cards-46.md#card-13) · [PDF 00 · p. 611](../source-00-10.md#page-611) · [PDF 00 · p. 25](../source-00-1.md#page-25) · [PDF 00 · p. 56](../source-00-1.md#page-56) · [PDF 00 · p. 431](../source-00-7.md#page-431)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 11

**Decode the harmless sample key and compare it with its input without printing the content.**

<details>
<summary>Show solution</summary>

A silent comparison with exit status zero means the bytes match. Use only a dummy value.

```bash
kubectl get secret demo -o jsonpath='{.data.key}' | base64 -d | cmp - sample.txt
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 613](../source-00-10.md#page-613) · [PDF 00 · p. 56](../source-00-1.md#page-56) · [PDF 00 · p. 613](../source-00-10.md#page-613) · [PDF 00 · p. 614](../source-00-10.md#page-614)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 12

**Create two ConfigMaps from the same .env file. Make one key per line in the first and one key for the whole file in the second.**

<details>
<summary>Show solution</summary>

Use an input file containing only dummy configuration. Compare the resulting data maps.

```bash
kubectl create cm entries --from-env-file=app.env
kubectl create cm whole --from-file=app.env
kubectl get cm entries whole -o yaml
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 91](../source-00-2.md#page-91) · [PDF 00 · p. 80](../source-00-2.md#page-80) · [PDF 00 · p. 81](../source-00-2.md#page-81) · [PDF 00 · p. 88](../source-00-2.md#page-88)

</details>

[Back to questions](#configuration-and-secrets)

## Exercise 13

**Project a single ConfigMap key into a different filename without changing the source.**

<details>
<summary>Show solution</summary>

Select the key in items and set its relative path. Other keys are excluded from this projection.

```yaml
volumes:
  - name: settings
    configMap:
      name: settings
      items:
        - key: app.conf
          path: runtime.conf
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 85](../source-00-2.md#page-85)

</details>

[Back to questions](#configuration-and-secrets)

[Next topic →](storage.md)
