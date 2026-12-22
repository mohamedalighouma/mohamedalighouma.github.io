[← Study index](README.md) · [All cards](patterns.md)

# Multi-container Pods

- [701 · MULTI-CONTAINER POD = SHARED LIFECYCLE](#card-1)
- [702 · INITCONTAINER VS SIDECAR](#card-2)
- [703 · INITCONTAINER FLOW](#card-3)
- [704 · INITCONTAINER PATTERN](#card-4)
- [705 · INITCONTAINER FAILURE BEHAVIOR](#card-5)
- [706 · INITCONTAINER DEBUG FLOW](#card-6)
- [707 · SIDECAR CONCEPT](#card-7)
- [708 · SIDECAR PATTERN](#card-8)
- [709 · SHARED EMPTYDIR PATTERN](#card-9)
- [710 · SIDECAR LOGGING FLOW](#card-10)
- [711 · CONTAINER COMMUNICATION VIA LOCALHOST](#card-11)
- [712 · MULTI-CONTAINER DEBUG FLOW](#card-12)
- [713 · `-c` FLAG IS CRITICAL](#card-13)
- [714 · SHARED VOLUME DEBUGGING](#card-14)
- [715 · INITCONTAINER WAITING PATTERN](#card-15)
- [716 · SIDECAR RESOURCE PROBLEMS](#card-16)
- [717 · MULTI-CONTAINER READINESS ISSUES](#card-17)
- [718 · FASTEST MULTI-CONTAINER TROUBLESHOOTING MINDSET](#card-18)
- [719 · MOST COMMON MULTI-CONTAINER EXAM TRAPS](#card-19)
- [720 · THE BIGGEST MULTI-CONTAINER SECRET](#card-20)

## Card 1

**701 · MULTI-CONTAINER POD = SHARED LIFECYCLE**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE RULE
All containers inside the Pod share:
network
          localhost

volumes
Pod lifecycle

HUGE RESULT
Containers can communicate using:
          localhost
~~~~

[Source · page 194](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=194)

</details>


## Card 2

**702 · INITCONTAINER VS SIDECAR**

<details>
<summary>Show notes</summary>

~~~~text
Critical distinction.

HUGE DIFFERENCE
initContainer = runs first, exits
sidecar = runs continuously

HUGE EXAM TRAP
Candidates confuse them constantly.
~~~~

[Source · page 194](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=194)

</details>


## Card 3

**703 · INITCONTAINER FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE FLOW
InitContainer
→ prepares environment
→ main container starts

HUGE USE CASES
wait for DB = VERY HIGH

generate config = HIGH
download files = HIGH
~~~~

[Source · page 194](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=194)

</details>


## Card 4

**704 · INITCONTAINER PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
            initContainers:
            - name: init

image: busybox

HUGE RULE
Runs BEFORE app containers.
~~~~

[Source · page 195](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=195)

</details>


## Card 5

**705 · INITCONTAINER FAILURE BEHAVIOR**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

HUGE RULE
If initContainer fails:
main container NEVER starts

HUGE CLUE
Pod stuck in:
Init:
state.
~~~~

[Source · page 195](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=195)

</details>


## Card 6

**706 · INITCONTAINER DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical reflex.

FLOW
            k describe pod
            k logs pod -c init-container

HUGE BENEFIT
Instant root-cause visibility.
~~~~

[Source · page 195](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=195)

</details>


## Card 7

**707 · SIDECAR CONCEPT**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE ROLE
Sidecar assists main container continuously.

HUGE USE CASES
logging = VERY HIGH
proxy = HIGH

monitoring = HIGH
~~~~

[Source · page 195](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=195)

</details>


## Card 8

**708 · SIDECAR PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
         containers:
         - name: app
         - name: sidecar

HUGE RULE
Both run simultaneously.
~~~~

[Source · page 196](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=196)

</details>


## Card 9

**709 · SHARED EMPTYDIR PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Extremely common.

PATTERN
         volumes:
         - name: shared

emptyDir: {}

HUGE PURPOSE
Containers exchange files.
~~~~

[Source · page 196](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=196)

</details>


## Card 10

**710 · SIDECAR LOGGING FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Classic CKAD scenario.

HUGE FLOW
app writes logs
→
sidecar reads logs
→
exports logs

HUGE REQUIREMENT
Shared volume.
~~~~

[Source · page 196](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=196)

</details>


## Card 11

**711 · CONTAINER COMMUNICATION VIA LOCALHOST**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE RULE
Containers inside same Pod share network namespace.

HUGE RESULT
One container can access another using:
         localhost

EXAMPLE
           localhost:8080
~~~~

[Source · page 196](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=196)

</details>


## Card 12

**712 · MULTI-CONTAINER DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

FLOW
           k get pods
           k describe pod
           k logs pod -c container

HUGE BENEFIT
Per-container visibility.
~~~~

[Source · page 197](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=197)

</details>


## Card 13

**713 · `-c` FLAG IS CRITICAL**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RULE
Without:
-c
you may inspect wrong container logs.

EXAMPLE
           k logs pod -c sidecar
~~~~

[Source · page 197](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=197)

</details>


## Card 14

**714 · SHARED VOLUME DEBUGGING**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE CHECK
           k exec -it pod -c app -- sh

then:
ls
cat

HUGE BENEFIT
Verify real file sharing.
~~~~

[Source · page 197](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=197)

</details>


## Card 15

**715 · INITCONTAINER WAITING PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Extremely common.

PATTERN
           command:
           - sh
           - -c
           - until nslookup db; do sleep 2; done

HUGE PURPOSE

Wait for dependency.
~~~~

[Source · page 197](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=197)

</details>


## Card 16

**716 · SIDECAR RESOURCE PROBLEMS**

<details>
<summary>Show notes</summary>

~~~~text
Sneaky issue.

HUGE REALITY
Each container consumes resources independently.

HUGE RESULT
Sidecar can trigger:
OOMKilled
~~~~

[Source · page 198](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=198)

</details>


## Card 17

**717 · MULTI-CONTAINER READINESS ISSUES**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE RULE
Pod Ready depends on:
ALL required containers

HUGE RESULT
One failing sidecar may break whole Pod readiness.
~~~~

[Source · page 198](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=198)

</details>


## Card 18

**718 · FASTEST MULTI-CONTAINER TROUBLESHOOTING MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

THINK
Which container is failing?
Are volumes shared correctly?
Is localhost communication working?
~~~~

[Source · page 198](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=198)

</details>


## Card 19

**719 · MOST COMMON MULTI-CONTAINER EXAM TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
forgetting `-c` = VERY HIGH
broken shared volume = VERY HIGH
initContainer never exits = HIGH
wrong mountPath = HIGH
~~~~

[Source · page 198](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=198)

</details>


## Card 20

**720 · THE BIGGEST MULTI-CONTAINER SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD multi-container problems are NOT advanced architecture problems.
They are usually:
wrong shared volume

wrong container logs
broken init logic
            localhost misunderstanding

The strongest candidates isolate containers individually:
one container
one volume
one connection
at a time
~~~~

[Source · page 198](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=198)

</details>
