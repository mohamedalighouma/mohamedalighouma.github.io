[← Study index](README.md) · [All cards](patterns.md)

# Debugging commands

- [761 · THE MOST IMPORTANT COMMAND](#card-1)
- [762 · MOST COMMON PENDING CAUSE #1](#card-2)
- [763 · MOST COMMON CAUSE #2](#card-3)
- [764 · MOST COMMON CAUSE #3](#card-4)
- [765 · MOST COMMON CAUSE #4](#card-5)
- [766 · MOST COMMON CAUSE #5](#card-6)
- [767 · MOST COMMON CAUSE #6](#card-7)
- [768 · RESOURCE REQUESTS DRIVE SCHEDULING](#card-8)
- [769 · FASTEST PENDING DEBUG FLOW](#card-9)
- [770 · `ContainerCreating` ≠ Pending](#card-10)
- [771 · IMAGEPULLBACKOFF RELATIONSHIP](#card-11)
- [772 · WATCH PENDING PODS LIVE](#card-12)
- [773 · NODE CAPACITY CHECK](#card-13)
- [774 · MULTI-CONTAINER PENDING ISSUES](#card-14)
- [775 · AFFINITY/ANTI-AFFINITY PROBLEMS](#card-15)
- [776 · STORAGECLASS ISSUES](#card-16)
- [777 · EVENTS ARE THE REAL ANSWER](#card-17)
- [778 · FASTEST PENDING TROUBLESHOOTING MINDSET](#card-18)
- [779 · BIGGEST PENDING EXAM TRAPS](#card-19)
- [780 · THE BIGGEST PENDING SECRET](#card-20)

## Card 1

**761 · THE MOST IMPORTANT COMMAND**

<details>
<summary>Show notes</summary>

~~~~text
Critical reflex.

COMMAND
          k describe pod

HUGE GOLDMINE
The:
Events
section almost always explains WHY.
~~~~

[Source · page 211](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=211)

</details>


## Card 2

**762 · MOST COMMON PENDING CAUSE #1**

<details>
<summary>Show notes</summary>

~~~~text
VERY HIGH frequency.

CAUSE
Insufficient CPU or memory

HUGE EVENT
          0/X nodes available:

Insufficient cpu

HUGE FIXES
lower requests
scale cluster
delete workloads
~~~~

[Source · page 211](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=211)

</details>


## Card 3

**763 · MOST COMMON CAUSE #2**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

CAUSE
PVC Pending

HUGE RESULT
Pod waits forever for storage.

HUGE CHECK
         k get pvc

HUGE STATUS
         Pending
~~~~

[Source · page 211](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=211)

</details>


## Card 4

**764 · MOST COMMON CAUSE #3**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

CAUSE
nodeSelector mismatch

HUGE RESULT
No node matches labels.

HUGE CHECK
         k get nodes --show-labels

HUGE FIX
Correct selector labels.
~~~~

[Source · page 212](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=212)

</details>


## Card 5

**765 · MOST COMMON CAUSE #4**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

CAUSE
taints without tolerations

HUGE EVENT
node(s) had taint

HUGE CHECK
         k describe node

HUGE FIX
Add tolerations.
~~~~

[Source · page 212](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=212)

</details>


## Card 6

**766 · MOST COMMON CAUSE #5**

<details>
<summary>Show notes</summary>

~~~~text
Common.

CAUSE
image pull secrets missing

HUGE RESULT
Pod may stay Pending or ContainerCreating.

HUGE CHECK
            k describe pod

Look for:
ErrImagePull
~~~~

[Source · page 212](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=212)

</details>


## Card 7

**767 · MOST COMMON CAUSE #6**

<details>
<summary>Show notes</summary>

~~~~text
Common.

CAUSE
volume mount problems

HUGE SYMPTOMS
mount failures
volume setup errors

HUGE CHECK
            k describe pod
~~~~

[Source · page 213](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=213)

</details>


## Card 8

**768 · RESOURCE REQUESTS DRIVE SCHEDULING**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE RULE
Scheduler uses:
requests
NOT:
limits

HUGE RESULT
Too-large requests block scheduling.
~~~~

[Source · page 213](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=213)

</details>


## Card 9

**769 · FASTEST PENDING DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam workflow.

FLOW
            k describe pod
            k get nodes
            k get pvc
            k get events

HUGE BENEFIT
Finds majority of causes quickly.
~~~~

[Source · page 213](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=213)

</details>


## Card 10

**770 · `ContainerCreating` ≠ Pending**

<details>
<summary>Show notes</summary>

~~~~text
Important distinction.

HUGE DIFFERENCE

         Pending = scheduling/dependency
         ContainerCreating = startup setup

HUGE RESULT
Different debugging mindset.
~~~~

[Source · page 213](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=213)

</details>


## Card 11

**771 · IMAGEPULLBACKOFF RELATIONSHIP**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE FLOW
Often:
         Pending

→
         ContainerCreating
→
ImagePullBackOff

HUGE LESSON
Watch state transitions carefully.
~~~~

[Source · page 214](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=214)

</details>


## Card 12

**772 · WATCH PENDING PODS LIVE**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

COMMAND
         k get pods -w

HUGE BENEFIT
Observe scheduling behavior directly.
~~~~

[Source · page 214](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=214)

</details>


## Card 13

**773 · NODE CAPACITY CHECK**

<details>
<summary>Show notes</summary>

~~~~text
Important.

COMMAND
         k describe node

HUGE SECTION
Allocated resources

HUGE BENEFIT
Shows scheduler pressure.
~~~~

[Source · page 214](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=214)

</details>


## Card 14

**774 · MULTI-CONTAINER PENDING ISSUES**

<details>
<summary>Show notes</summary>

~~~~text
Sometimes appears.

HUGE CAUSES
shared volume issues

initContainer blocking
image pull failures

HUGE CHECK
          k describe pod
~~~~

[Source · page 214](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=214)

</details>


## Card 15

**775 · AFFINITY/ANTI-AFFINITY PROBLEMS**

<details>
<summary>Show notes</summary>

~~~~text
Less common but important.

HUGE RESULT
Scheduler cannot satisfy placement rules.

HUGE EVENT
didn't match pod affinity rules
~~~~

[Source · page 215](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=215)

</details>


## Card 16

**776 · STORAGECLASS ISSUES**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

HUGE RESULT
PVC remains Pending forever.

HUGE CHECK
          k get sc

HUGE COMMON CAUSES
missing default StorageClass
typo
no provisioner
~~~~

[Source · page 215](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=215)

</details>


## Card 17

**777 · EVENTS ARE THE REAL ANSWER**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE REALITY
Most Pending problems become obvious in:
Events

HUGE MISTAKE
Candidates ignore Events.
~~~~

[Source · page 215](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=215)

</details>


## Card 18

**778 · FASTEST PENDING TROUBLESHOOTING MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

THINK
Can Kubernetes:
schedule it?

mount it?
pull it?
start it?
~~~~

[Source · page 215](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=215)

</details>


## Card 19

**779 · BIGGEST PENDING EXAM TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
forgetting `describe`
PVC Pending
nodeSelector mismatch
taints
~~~~

[Source · page 216](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=216)

</details>


## Card 20

**780 · THE BIGGEST PENDING SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD Pending Pods problems are NOT mysterious.
They are usually:
resource shortages
PVC issues
node label mismatches
taints
The strongest candidates immediately inspect:
Events
~~~~

[Source · page 216](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=216)

</details>
