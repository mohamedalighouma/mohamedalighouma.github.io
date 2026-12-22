[← Study index](README.md) · [All cards](patterns.md)

# Volumes and emptyDir

- [621 · EMPTYDIR = TEMPORARY STORAGE](#card-1)
- [622 · EMPTYDIR USE CASES](#card-2)
- [623 · PVC = PERSISTENT STORAGE](#card-3)
- [624 · PVC MOUNT PATTERN](#card-4)
- [625 · PVC DEBUG FLOW](#card-5)
- [626 · PVC STATUS MEANINGS](#card-6)
- [627 · STORAGECLASS ISSUES](#card-7)
- [628 · ACCESS MODES](#card-8)
- [629 · VOLUMEMOUNTS + VOLUMES MUST MATCH](#card-9)
- [630 · CONFIGMAP VOLUME PATTERN](#card-10)
- [631 · SECRET VOLUME PATTERN](#card-11)
- [632 · READONLY SECRET MOUNTS](#card-12)
- [633 · INITCONTAINER + SHARED VOLUME](#card-13)
- [634 · SIDECAR + SHARED VOLUME](#card-14)
- [635 · HOSTPATH VOLUMES](#card-15)
- [636 · SUBPATH TRAP](#card-16)
- [637 · FILE PERMISSIONS ISSUES](#card-17)
- [638 · STORAGE DEBUGGING INSIDE POD](#card-18)
- [639 · THE FASTEST STORAGE TROUBLESHOOTING MINDSET](#card-19)
- [640 · THE BIGGEST STORAGE SECRET](#card-20)

## Card 1

**621 · EMPTYDIR = TEMPORARY STORAGE**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE RULE
`emptyDir` lives:
as long as Pod lives

HUGE RESULT
Pod deleted:
data disappears
~~~~

[Source · page 176](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=176)

</details>


## Card 2

**622 · EMPTYDIR USE CASES**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

BEST USES
sidecars = VERY HIGH
shared files = HIGH
cache = HIGH

PATTERN
         volumes:

- name: shared
emptyDir: {}
~~~~

[Source · page 176](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=176)

</details>


## Card 3

**623 · PVC = PERSISTENT STORAGE**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE RULE
PVC survives:
Pod restarts/recreation

HUGE USE CASES
databases = persistence
uploads = persistence

stateful apps = persistence
~~~~

[Source · page 176](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=176)

</details>


## Card 4

**624 · PVC MOUNT PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
         volumes:

- name: data
persistentVolumeClaim:
claimName: my-pvc

HUGE RULE
PVC must exist FIRST.
~~~~

[Source · page 177](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=177)

</details>


## Card 5

**625 · PVC DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam habit.

FLOW
         k get pvc
         k describe pvc
         k get pv

HUGE LESSON
PVC Pending often blocks Pods.
~~~~

[Source · page 177](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=177)

</details>


## Card 6

**626 · PVC STATUS MEANINGS**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

STATUSES
Bound = working
Pending = no storage available

HUGE RULE
Pending PVC = storage problem
~~~~

[Source · page 177](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=177)

</details>


## Card 7

**627 · STORAGECLASS ISSUES**

<details>
<summary>Show notes</summary>

~~~~text
Extremely common.

HUGE SYMPTOMS
PVC never binds.

CHECK
         k get sc

MOST COMMON CAUSES
no default SC = VERY HIGH

wrong StorageClass name = HIGH
~~~~

[Source · page 177](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=177)

</details>


## Card 8

**628 · ACCESS MODES**

<details>
<summary>Show notes</summary>

~~~~text
Important concept.

COMMON MODES
ReadWriteOnce = single node
ReadOnlyMany = shared read
ReadWriteMany = shared write

HUGE TRAP
Access mode mismatch.
~~~~

[Source · page 178](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=178)

</details>


## Card 9

**629 · VOLUMEMOUNTS + VOLUMES MUST MATCH**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST YAML traps.

EXAMPLE
         volumes:

- name: data
must match:
volumeMounts:
- name: data

HUGE RESULT
Mismatch breaks mounting.
~~~~

[Source · page 178](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=178)

</details>


## Card 10

**630 · CONFIGMAP VOLUME PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
         configMap:

name: app-config

HUGE RESULT
Each key becomes:
a file

VERIFY
ls
cat
inside Pod.
~~~~

[Source · page 178](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=178)

</details>


## Card 11

**631 · SECRET VOLUME PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE RULE
Secrets mounted as files automatically decode:
base64 values

HUGE BENEFIT
Apps read plain text.
~~~~

[Source · page 178](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=178)

</details>


## Card 12

**632 · READONLY SECRET MOUNTS**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
         readOnly: true

HUGE USE CASE
Safer secret handling.
~~~~

[Source · page 179](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=179)

</details>


## Card 13

**633 · INITCONTAINER + SHARED VOLUME**

<details>
<summary>Show notes</summary>

~~~~text
Extremely common pattern.

HUGE FLOW
InitContainer writes files
→
main container reads files

HUGE REQUIREMENT
Shared volume.
~~~~

[Source · page 179](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=179)

</details>


## Card 14

**634 · SIDECAR + SHARED VOLUME**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE FLOW
app writes logs
→
sidecar reads logs

HUGE REQUIREMENT
Shared `emptyDir`.
~~~~

[Source · page 179](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=179)

</details>


## Card 15

**635 · HOSTPATH VOLUMES**

<details>
<summary>Show notes</summary>

~~~~text
Sometimes appears.

HUGE RULE
Mounts node filesystem directly.

HUGE WARNING
Usually:
not production-safe
~~~~

[Source · page 179](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=179)

</details>


## Card 16

**636 · SUBPATH TRAP**

<details>
<summary>Show notes</summary>

~~~~text
Sneaky issue.

HUGE RESULT
Wrong `subPath` can hide files unexpectedly.

VERIFY INSIDE POD
ls
pwd
~~~~

[Source · page 180](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=180)

</details>


## Card 17

**637 · FILE PERMISSIONS ISSUES**

<details>
<summary>Show notes</summary>

~~~~text
Sometimes appears.

HUGE SYMPTOM
permission denied

COMMON FIX
             securityContext:

fsGroup:
~~~~

[Source · page 180](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=180)

</details>


## Card 18

**638 · STORAGE DEBUGGING INSIDE POD**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

ALWAYS VERIFY
             k exec -it pod -- sh

CHECK
files = ls
content = cat
permissions = id / ls -l
persistence = write/read
~~~~

[Source · page 180](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=180)

</details>


## Card 19

**639 · THE FASTEST STORAGE TROUBLESHOOTING MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

THINK
Is storage:
missing
not mounted
not persistent

permission blocked
or Pending?
~~~~

[Source · page 180](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=180)

</details>


## Card 20

**640 · THE BIGGEST STORAGE SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD storage questions are NOT about:
advanced storage systems
They are usually about:
mount correctness
PVC binding
shared volumes
ephemeral vs persistent behavior
~~~~

[Source · page 181](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=181)

</details>
