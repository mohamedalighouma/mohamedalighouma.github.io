[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Volumes and storage

[Run applications · Practice this topic](https://mohamedalighouma.github.io/ckad/cards/#storage) · [All study paths](../patterns.md)

- [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](#exercise-1)
- [Request a 1 GiB volume and wait for provisioning.](#exercise-2)
- [Mount claim data at /data in a test workload.](#exercise-3)
- [A claim stays Pending. Distinguish delayed binding from incompatible storage.](#exercise-4)
- [Select an access mode for one node, several writing nodes or exactly one Pod.](#exercise-5)
- [A claim is Bound but the expected path is empty. Inspect the mount chain.](#exercise-6)
- [Why does a hostPath file disappear when the Pod moves to another node?](#exercise-7)
- [Mount just app.conf without hiding the application’s existing directory.](#exercise-8)
- [Create a memory-backed scratch volume capped at 64Mi. What resource is charged?](#exercise-9)
- [Two containers start together and a file read intermittently fails. Fix the race.](#exercise-10)

## Exercise 1

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#storage-1)

**Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.**

<details>
<summary>Show solution</summary>

emptyDir survives a container restart inside the same Pod and is lost with that Pod. Use a retained PVC when a replacement needs the data.

```yaml
volumes:
  - name: scratch
    emptyDir: {}
```

</details>

<details>
<summary>Related notes</summary>

- [C017 · VOLUME QUESTIONS](../cards-01.md#card-17)
- [C051 · EMPTYDIR QUESTIONS](../cards-03.md#card-7)
- [C154 · THE “EMPTYDIR” REFLEX](../cards-08.md#card-10)
- [C193 · EMPTYDIR EXPECTED TO PERSIST](../cards-10.md#card-9)
- [C553 · EMPTYDIR PATTERN](../cards-29.md#card-9)
- [C585 · EMPTYDIR = TEMPORARY STORAGE](../cards-32.md#card-1)
- [C586 · EMPTYDIR USE CASES](../cards-32.md#card-2)
- [C604 · THE BIGGEST STORAGE SECRET](../cards-32.md#card-20)
- [C853 · EMPTYDIR VS PVC](../cards-46.md#card-9)
- [C864 · THE BIGGEST STORAGE SECRET](../cards-46.md#card-20)
- [C919 · EMPTYDIR INSIDE STATEFULSETS](../cards-49.md#card-15)

[PDF 00 · p. 24](../source-00-1.md#page-24) · [PDF 00 · p. 25](../source-00-1.md#page-25) · [PDF 00 · p. 28](../source-00-1.md#page-28) · [PDF 00 · p. 150](../source-00-3.md#page-150)

</details>

[Back to questions](#volumes-and-storage)

## Exercise 2

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#storage-2)

**Request a 1 GiB volume and wait for provisioning.**

<details>
<summary>Show solution</summary>

This example assumes a default StorageClass. A delayed binding class may wait for a consuming Pod.

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata: {name: data}
spec:
  accessModes: [ReadWriteOnce]
  resources:
    requests: {storage: 1Gi}
```

</details>

<details>
<summary>Related notes</summary>

- [C052 · PVC QUESTIONS](../cards-03.md#card-8)
- [C255 · “CREATE PVC”](../cards-14.md#card-11)
- [C587 · PVC = PERSISTENT STORAGE](../cards-32.md#card-3)
- [C845 · PVC = STORAGE REQUEST](../cards-46.md#card-1)

[PDF 00 · p. 319](../source-00-5.md#page-319) · [PDF 00 · p. 28](../source-00-1.md#page-28) · [PDF 00 · p. 150](../source-00-3.md#page-150) · [PDF 00 · p. 199](../source-00-4.md#page-199)

</details>

[Back to questions](#volumes-and-storage)

## Exercise 3

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#storage-3)

**Mount claim data at /data in a test workload.**

<details>
<summary>Show solution</summary>

The Pod-local volume name connects the mount to the claim. Recreate the consumer with the same claim to test persistence.

```yaml
volumes:
  - name: disk
    persistentVolumeClaim: {claimName: data}
containers:
  - name: writer
    image: busybox:1.36
    command: ["sleep","3600"]
    volumeMounts:
      - {name: disk, mountPath: /data}
```

</details>

<details>
<summary>Related notes</summary>

- [C374 · THE “PVC MOUNT” PATTERN](../cards-20.md#card-10)
- [C554 · PVC MOUNT PATTERN](../cards-29.md#card-10)
- [C588 · PVC MOUNT PATTERN](../cards-32.md#card-4)

[PDF 00 · p. 25](../source-00-1.md#page-25) · [PDF 00 · p. 26](../source-00-1.md#page-26) · [PDF 00 · p. 435](../source-00-7.md#page-435) · [PDF 00 · p. 436](../source-00-7.md#page-436)

</details>

[Back to questions](#volumes-and-storage)

## Exercise 4

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#storage-4)

**A claim stays Pending. Distinguish delayed binding from incompatible storage.**

<details>
<summary>Show solution</summary>

Check class spelling, provisioner, binding mode, capacity, access modes and consumer scheduling events. Bound confirms association, not a successful mount.

```bash
kubectl get pvc,pv
kubectl describe pvc data
kubectl get storageclass -o wide
kubectl describe pod writer
```

</details>

<details>
<summary>Related notes</summary>

- [C438 · CHECK PVC FAST](../cards-23.md#card-14)
- [C146 · THE “PVC BROKEN” REFLEX](../cards-08.md#card-2)
- [C170 · “FIX THE PVC”](../cards-09.md#card-6)
- [C192 · PVC EXISTS BUT POD STILL PENDING](../cards-10.md#card-8)
- [C216 · IF PVC STUCK PENDING](../cards-12.md#card-12)
- [C278 · k get pvc](../cards-15.md#card-14)
- [C279 · k describe pvc](../cards-15.md#card-15)
- [C337 · PVC = Pending](../cards-18.md#card-13)
- [C356 · THE “PVC BLOCKS EVERYTHING” TRAP](../cards-19.md#card-12)
- [C389 · PVC DEBUG FLOW](../cards-21.md#card-5)
- [C455 · THE GRADER CHECKS PVC BINDING](../cards-24.md#card-11)
- [C474 · “FIX PVC PENDING”](../cards-25.md#card-10)
- [C494 · PVC EXISTS BUT NEVER BINDS](../cards-26.md#card-10)
- [C589 · PVC DEBUG FLOW](../cards-32.md#card-5)
- [C590 · PVC STATUS MEANINGS](../cards-32.md#card-6)
- [C591 · STORAGECLASS ISSUES](../cards-32.md#card-7)
- [C707 · MOST COMMON CAUSE #2](../cards-39.md#card-3)
- [C720 · STORAGECLASS ISSUES](../cards-39.md#card-16)
- [C846 · THE MOST IMPORTANT STORAGE COMMAND](../cards-46.md#card-2)
- [C847 · PVC PENDING = HUGE EXAM SIGNAL](../cards-46.md#card-3)
- [C848 · CHECK STORAGECLASSES](../cards-46.md#card-4)
- [C849 · STORAGECLASS TYPO TRAP](../cards-46.md#card-5)
- [C852 · FAST PVC DEBUG FLOW](../cards-46.md#card-8)
- [C862 · FASTEST STORAGE TROUBLESHOOTING MINDSET](../cards-46.md#card-18)
- [C863 · MOST COMMON STORAGE EXAM TRAPS](../cards-46.md#card-19)
- [C914 · PVC PROBLEMS ARE VERY COMMON](../cards-49.md#card-10)

[PDF 00 · p. 142](../source-00-3.md#page-142) · [PDF 00 · p. 162](../source-00-3.md#page-162) · [PDF 00 · p. 270](../source-00-5.md#page-270) · [PDF 00 · p. 287](../source-00-5.md#page-287)

</details>

[Back to questions](#volumes-and-storage)

## Exercise 5

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#storage-5)

**Select an access mode for one node, several writing nodes or exactly one Pod.**

<details>
<summary>Show solution</summary>

ReadWriteOnce permits one node and potentially multiple Pods there. ReadWriteMany allows multiple nodes on supporting storage. ReadWriteOncePod constrains supported CSI storage to one Pod.

</details>

<details>
<summary>Related notes</summary>

- [C592 · ACCESS MODES](../cards-32.md#card-8)
- [C850 · ACCESS MODES CONFUSION](../cards-46.md#card-6)

[PDF 00 · p. 578](../source-00-9.md#page-578) · [PDF 00 · p. 729](../source-00-12.md#page-729)

</details>

[Back to questions](#volumes-and-storage)

## Exercise 6

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#storage-6)

**A claim is Bound but the expected path is empty. Inspect the mount chain.**

<details>
<summary>Show solution</summary>

Compare volumeMounts.name, volumes.name, claimName and mountPath. Check FailedMount events and the filesystem inside the correct container.

```bash
kubectl describe pod writer
kubectl exec writer -c writer -- ls -la /data
```

</details>

<details>
<summary>Related notes</summary>

- [C106 · PVC MOUNT FAILS](../cards-06.md#card-2)
- [C293 · WRONG VOLUME NAME](../cards-16.md#card-9)
- [C294 · WRONG MOUNT PATH](../cards-16.md#card-10)
- [C458 · THE GRADER CHECKS MOUNTED FILES](../cards-24.md#card-14)
- [C498 · MOUNT PATH TYPO](../cards-26.md#card-14)
- [C593 · VOLUMEMOUNTS + VOLUMES MUST MATCH](../cards-32.md#card-9)
- [C602 · STORAGE DEBUGGING INSIDE POD](../cards-32.md#card-18)
- [C603 · THE FASTEST STORAGE TROUBLESHOOTING MINDSET](../cards-32.md#card-19)
- [C711 · MOST COMMON CAUSE #6](../cards-39.md#card-7)
- [C851 · MOUNTPATH VS VOLUME NAME](../cards-46.md#card-7)
- [C860 · VOLUME MOUNT FAILURES](../cards-46.md#card-16)

[PDF 00 · p. 611](../source-00-10.md#page-611) · [PDF 00 · p. 65](../source-00-1.md#page-65) · [PDF 00 · p. 146](../source-00-3.md#page-146) · [PDF 00 · p. 166](../source-00-3.md#page-166)

</details>

[Back to questions](#volumes-and-storage)

## Exercise 7

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#storage-7)

**Why does a hostPath file disappear when the Pod moves to another node?**

<details>
<summary>Show solution</summary>

The path belongs to the node. Choose portable persistent storage if data must follow a replacement Pod. Inspect placement before and after a move.

```bash
kubectl get pods -o wide
```

</details>

<details>
<summary>Related notes</summary>

- [C599 · HOSTPATH VOLUMES](../cards-32.md#card-15)
- [C854 · HOSTPATH WARNING](../cards-46.md#card-10)

[PDF 00 · p. 581](../source-00-9.md#page-581) · [PDF 00 · p. 731](../source-00-12.md#page-731)

</details>

[Back to questions](#volumes-and-storage)

## Exercise 8

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#storage-8)

**Mount just app.conf without hiding the application’s existing directory.**

<details>
<summary>Show solution</summary>

Use subPath on the config mount. Recreate the Pod to pick up source changes.

```yaml
volumeMounts:
  - name: config
    mountPath: /etc/app/app.conf
    subPath: app.conf
```

</details>

<details>
<summary>Related notes</summary>

- [C600 · SUBPATH TRAP](../cards-32.md#card-16)
- [C856 · SUBPATH TRAP](../cards-46.md#card-12)

[PDF 00 · p. 582](../source-00-9.md#page-582) · [PDF 00 · p. 732](../source-00-12.md#page-732)

</details>

[Back to questions](#volumes-and-storage)

## Exercise 9

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#storage-9)

**Create a memory-backed scratch volume capped at 64Mi. What resource is charged?**

<details>
<summary>Show solution</summary>

tmpfs writes consume memory. Plan memory limits as well as a size cap. The files are tied to the Pod lifetime.

```yaml
volumes:
  - name: cache
    emptyDir:
      medium: Memory
      sizeLimit: 64Mi
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 24](../source-00-1.md#page-24) · [PDF 00 · p. 26](../source-00-1.md#page-26)

</details>

[Back to questions](#volumes-and-storage)

## Exercise 10

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#storage-10)

**Two containers start together and a file read intermittently fails. Fix the race.**

<details>
<summary>Show solution</summary>

Do not rely on the order of ordinary containers. Make the writer a regular init container for one-time setup or have the reader wait with a bounded timeout. Both paths must point to the same volume.

```bash
kubectl logs shared-emptydir -c writer
kubectl logs shared-emptydir -c reader
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 26](../source-00-1.md#page-26) · [PDF 00 · p. 27](../source-00-1.md#page-27)

</details>

[Back to questions](#volumes-and-storage)

[Choose another topic](../patterns.md)
