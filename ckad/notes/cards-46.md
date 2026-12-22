[← Study index](README.md) · [All cards](patterns.md)

# PVCs

- [901 · PVC = STORAGE REQUEST](#card-1)
- [902 · THE MOST IMPORTANT STORAGE COMMAND](#card-2)
- [903 · PVC PENDING = HUGE EXAM SIGNAL](#card-3)
- [904 · CHECK STORAGECLASSES](#card-4)
- [905 · STORAGECLASS TYPO TRAP](#card-5)
- [906 · ACCESS MODES CONFUSION](#card-6)
- [907 · MOUNTPATH VS VOLUME NAME](#card-7)
- [908 · FAST PVC DEBUG FLOW](#card-8)
- [909 · EMPTYDIR VS PVC](#card-9)
- [910 · HOSTPATH WARNING](#card-10)
- [911 · CONFIGMAP/SECRET VOLUMES](#card-11)
- [912 · SUBPATH TRAP](#card-12)
- [913 · READONLY SECRET VOLUMES](#card-13)
- [914 · MULTI-CONTAINER SHARED VOLUMES](#card-14)
- [915 · INITCONTAINERS + VOLUMES](#card-15)
- [916 · VOLUME MOUNT FAILURES](#card-16)
- [917 · FILESYSTEM PERMISSIONS](#card-17)
- [918 · FASTEST STORAGE TROUBLESHOOTING MINDSET](#card-18)
- [919 · MOST COMMON STORAGE EXAM TRAPS](#card-19)
- [920 · THE BIGGEST STORAGE SECRET](#card-20)

## Card 1

**901 · PVC = STORAGE REQUEST**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE ROLE
          Pod requests storage using:

PersistentVolumeClaim

HUGE FLOW
Pod
          → PVC
          → PV
          → StorageClass
~~~~

[Source · page 248](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=248)

</details>


## Card 2

**902 · THE MOST IMPORTANT STORAGE COMMAND**

<details>
<summary>Show notes</summary>

~~~~text
Critical reflex.

COMMAND
          k get pvc

HUGE CHECK
STATUS

GOOD
Bound

BAD
Pending
~~~~

[Source · page 248](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=248)

</details>


## Card 3

**903 · PVC PENDING = HUGE EXAM SIGNAL**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE MEANING
Storage cannot be provisioned.

HUGE ROOT CAUSES

no StorageClass
wrong StorageClass
no provisioner
insufficient storage
~~~~

[Source · page 248](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=248)

</details>


## Card 4

**904 · CHECK STORAGECLASSES**

<details>
<summary>Show notes</summary>

~~~~text
Critical reflex.

COMMAND
            k get sc

HUGE CHECK
            Default StorageClass:

(default)
~~~~

[Source · page 249](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=249)

</details>


## Card 5

**905 · STORAGECLASS TYPO TRAP**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE REALITY
            One typo causes:

PVC Pending forever

HUGE CHECK
            storageClassName:

carefully.
~~~~

[Source · page 249](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=249)

</details>


## Card 6

**906 · ACCESS MODES CONFUSION**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

COMMON MODES
RWO = one node read/write
ROX = many nodes read-only
RWX = many nodes read/write

HUGE TRAP
Unsupported access mode.
~~~~

[Source · page 249](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=249)

</details>


## Card 7

**907 · MOUNTPATH VS VOLUME NAME**

<details>
<summary>Show notes</summary>

~~~~text
Critical distinction.

HUGE RULE
volumeMounts.name = volume reference
mountPath = container filesystem path

HUGE TRAP

Candidates mix them constantly.
~~~~

[Source · page 249](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=249)

</details>


## Card 8

**908 · FAST PVC DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

FLOW
          k get pvc
          k describe pvc
          k get sc
          k describe pod

HUGE BENEFIT
Finds most storage failures quickly.
~~~~

[Source · page 250](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=250)

</details>


## Card 9

**909 · EMPTYDIR VS PVC**

<details>
<summary>Show notes</summary>

~~~~text
Critical distinction.

HUGE DIFFERENCE
emptyDir = temporary
PVC = persistent

HUGE RESULT
          Pod deletion removes:

emptyDir
~~~~

[Source · page 250](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=250)

</details>


## Card 10

**910 · HOSTPATH WARNING**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE REALITY
hostPath
ties storage to one node.

HUGE RESULT
Bad portability.

HUGE EXAM USE
Mostly simple learning/testing.
~~~~

[Source · page 250](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=250)

</details>


## Card 11

**911 · CONFIGMAP/SECRET VOLUMES**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE BENEFIT
Inject configuration files.

HUGE PATTERN
          volumes:
          - configMap:

           or:
           secret:
~~~~

[Source · page 250](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=250)

</details>


## Card 12

**912 · SUBPATH TRAP**

<details>
<summary>Show notes</summary>

~~~~text
Sneaky issue.

HUGE USE CASE
Mount single file only.

HUGE TRAP
Wrong subPath breaks mounts.
~~~~

[Source · page 251](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=251)

</details>


## Card 13

**913 · READONLY SECRET VOLUMES**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE REALITY
           Secrets often mounted:
           readOnly: true

HUGE RESULT
Write attempts fail.
~~~~

[Source · page 251](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=251)

</details>


## Card 14

**914 · MULTI-CONTAINER SHARED VOLUMES**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE PATTERN
           Multiple containers mount:

same volume

HUGE USE CASES
shared logs
sidecars
file sharing
~~~~

[Source · page 251](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=251)

</details>


## Card 15

**915 · INITCONTAINERS + VOLUMES**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE PATTERN
InitContainer prepares data inside volume.

HUGE FLOW
initContainer
           → write files
           → app container reads files
~~~~

[Source · page 251](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=251)

</details>


## Card 16

**916 · VOLUME MOUNT FAILURES**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE SYMPTOMS
MountVolume.SetUp failed
permission denied

HUGE CHECK
            k describe pod
~~~~

[Source · page 251](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=251)

</details>


## Card 17

**917 · FILESYSTEM PERMISSIONS**

<details>
<summary>Show notes</summary>

~~~~text
Common issue.

HUGE CAUSES
runAsUser
fsGroup
readOnly mounts

HUGE RESULT
Application startup failures.
~~~~

[Source · page 252](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=252)

</details>


## Card 18

**918 · FASTEST STORAGE TROUBLESHOOTING MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

THINK
            Did storage:
bind?
mount?
persist?
allow writes?
~~~~

[Source · page 252](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=252)

</details>


## Card 19

**919 · MOST COMMON STORAGE EXAM TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
PVC Pending
wrong mountPath
StorageClass typo
emptyDir persistence confusion
~~~~

[Source · page 252](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=252)

</details>


## Card 20

**920 · THE BIGGEST STORAGE SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD storage problems are NOT advanced storage engineering.
            They are usually:

PVC Pending
wrong mountPath
StorageClass typo

volume reference mismatch
The strongest candidates immediately verify:
        k get pvc
~~~~

[Source · page 252](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=252)

</details>
