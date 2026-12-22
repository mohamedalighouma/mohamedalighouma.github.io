[← Study index](README.md) · [All cards](patterns.md)

# CrashLoopBackOff

- [741 · CRASHLOOPBACKOFF MEANS](#card-1)
- [742 · THE MOST IMPORTANT COMMAND](#card-2)
- [743 · `describe` REVEALS ROOT CAUSE](#card-3)
- [744 · MOST COMMON CRASHLOOP CAUSE #1](#card-4)
- [745 · MOST COMMON CAUSE #2](#card-5)
- [746 · MOST COMMON CAUSE #3](#card-6)
- [747 · MOST COMMON CAUSE #4](#card-7)
- [748 · MOST COMMON CAUSE #5](#card-8)
- [749 · MOST COMMON CAUSE #6](#card-9)
- [750 · FASTEST CRASHLOOP FLOW](#card-10)
- [751 · EXIT CODES MATTER](#card-11)
- [752 · `Running` DOES NOT MEAN HEALTHY](#card-12)
- [753 · WATCHING RESTARTS LIVE](#card-13)
- [754 · READINESS VS CRASHLOOPS](#card-14)
- [755 · INITCONTAINER CRASHES](#card-15)
- [756 · IMAGE ERRORS ≠ CRASHLOOPBACKOFF](#card-16)
- [757 · FILESYSTEM/PERMISSION FAILURES](#card-17)
- [758 · APPLICATION LOGS ARE EVERYTHING](#card-18)
- [759 · BIGGEST CRASHLOOP EXAM TRAPS](#card-19)
- [760 · THE BIGGEST CRASHLOOP SECRET](#card-20)

## Card 1

**741 · CRASHLOOPBACKOFF MEANS**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE MEANING
Container:
starts
crashes
restarts
repeats forever

HUGE RESULT
Kubernetes enters backoff mode.
~~~~

[Source · page 205](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=205)

</details>


## Card 2

**742 · THE MOST IMPORTANT COMMAND**

<details>
<summary>Show notes</summary>

~~~~text
Critical reflex.

COMMAND
            k logs pod --previous

HUGE REALITY
The CURRENT container may be fresh and empty.
You need:
previous crashed container logs
~~~~

[Source · page 205](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=205)

</details>


## Card 3

**743 · `describe` REVEALS ROOT CAUSE**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

COMMAND
            k describe pod

HUGE GOLDMINE
Events section.
~~~~

[Source · page 205](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=205)

</details>


## Card 4

**744 · MOST COMMON CRASHLOOP CAUSE #1**

<details>
<summary>Show notes</summary>

~~~~text
VERY HIGH frequency.

CAUSE

missing environment variables

HUGE SYMPTOMS
app exits immediately
config errors
startup failure

HUGE CHECK
         k exec

env
~~~~

[Source · page 205](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=205)

</details>


## Card 5

**745 · MOST COMMON CAUSE #2**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

CAUSE
wrong ConfigMap or Secret reference

HUGE SYMPTOMS
CreateContainerConfigError
startup config failure

HUGE CHECK
         k get cm
         k get secret
~~~~

[Source · page 206](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=206)

</details>


## Card 6

**746 · MOST COMMON CAUSE #3**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

CAUSE
bad liveness probe

HUGE RESULT
Healthy app gets killed repeatedly.

HUGE CHECK
         k describe pod

Look for:
Liveness probe failed
~~~~

[Source · page 206](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=206)

</details>


## Card 7

**747 · MOST COMMON CAUSE #4**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

CAUSE
wrong startup command

HUGE EXAMPLES
typo
missing binary
wrong arguments

HUGE CHECK
         command:
         args:

inside YAML.
~~~~

[Source · page 206](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=206)

</details>


## Card 8

**748 · MOST COMMON CAUSE #5**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

CAUSE
OOMKilled

HUGE CHECK
         k describe pod

Look for:
Reason: OOMKilled

HUGE FIX
         resources.limits.memory
~~~~

[Source · page 207](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=207)

</details>


## Card 9

**749 · MOST COMMON CAUSE #6**

<details>
<summary>Show notes</summary>

~~~~text
Common.

CAUSE
dependency unavailable

EXAMPLES
DB
API
DNS

HUGE FIX
Use:
retry logic
or:
initContainer waiting
~~~~

[Source · page 207](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=207)

</details>


## Card 10

**750 · FASTEST CRASHLOOP FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam workflow.

FLOW

          k describe pod
          k logs --previous
          k get events

HUGE BENEFIT
Finds majority of issues quickly.
~~~~

[Source · page 207](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=207)

</details>


## Card 11

**751 · EXIT CODES MATTER**

<details>
<summary>Show notes</summary>

~~~~text
Important.

COMMON CODES
0 = clean exit
1 = generic app failure
137 = OOMKilled
143 = SIGTERM

HUGE CLUE
Exit codes narrow root causes fast.
~~~~

[Source · page 208](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=208)

</details>


## Card 12

**752 · `Running` DOES NOT MEAN HEALTHY**

<details>
<summary>Show notes</summary>

~~~~text
Critical lesson.

HUGE REALITY
Pod may briefly appear:
Running
before crashing again.

HUGE RESULT
Always inspect:
RESTARTS
column.
~~~~

[Source · page 208](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=208)

</details>


## Card 13

**753 · WATCHING RESTARTS LIVE**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

COMMAND
          k get pods -w

HUGE BENEFIT
Observe crash cycles directly.
~~~~

[Source · page 208](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=208)

</details>


## Card 14

**754 · READINESS VS CRASHLOOPS**

<details>
<summary>Show notes</summary>

~~~~text
Important distinction.

HUGE RULE

readiness failure = no traffic
CrashLoopBackOff = restart loop
~~~~

[Source · page 208](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=208)

</details>


## Card 15

**755 · INITCONTAINER CRASHES**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RESULT
Pod stuck in:
Init:
instead of CrashLoopBackOff.

HUGE DEBUG FLOW
          k logs pod -c init-container
~~~~

[Source · page 209](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=209)

</details>


## Card 16

**756 · IMAGE ERRORS ≠ CRASHLOOPBACKOFF**

<details>
<summary>Show notes</summary>

~~~~text
Important distinction.

HUGE DIFFERENCE
ImagePullBackOff = image issue
CrashLoopBackOff = runtime crash
~~~~

[Source · page 209](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=209)

</details>


## Card 17

**757 · FILESYSTEM/PERMISSION FAILURES**

<details>
<summary>Show notes</summary>

~~~~text
Sometimes appears.

HUGE SYMPTOMS
permission denied

HUGE FIXES
runAsUser
fsGroup
mountPath correction
~~~~

[Source · page 209](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=209)

</details>


## Card 18

**758 · APPLICATION LOGS ARE EVERYTHING**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE REALITY
Most CrashLoops become obvious instantly via logs.

HUGE RULE
Always prioritize:
          k logs --previous

FIRST.
~~~~

[Source · page 209](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=209)

</details>


## Card 19

**759 · BIGGEST CRASHLOOP EXAM TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
forgetting `--previous` = VERY HIGH
ignoring Events = VERY HIGH
probe failures = HIGH
missing env vars = HIGH
~~~~

[Source · page 209](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=209)

</details>


## Card 20

**760 · THE BIGGEST CRASHLOOP SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD CrashLoopBackOff problems are NOT Kubernetes problems.
They are usually:
application startup failures
bad probes
missing config
memory limits
The strongest candidates immediately ask:
What caused the container to EXIT?
not:
Why is Kubernetes broken?
~~~~

[Source · page 210](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=210)

</details>
