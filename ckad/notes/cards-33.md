[← Study index](README.md) · [All cards](patterns.md)

# Readiness and liveness

- [641 · READINESS PROBE = TRAFFIC CONTROL](#card-1)
- [642 · LIVENESS PROBE = RESTART CONTROL](#card-2)
- [643 · STARTUP PROBE = SLOW APP PROTECTION](#card-3)
- [644 · READINESS PROBE PATTERN](#card-4)
- [645 · LIVENESS PROBE PATTERN](#card-5)
- [646 · PROBE DEBUG FLOW](#card-6)
- [647 · THE BIGGEST READINESS LESSON](#card-7)
- [648 · READINESS + ENDPOINTS CONNECTION](#card-8)
- [649 · COMMON PROBE TYPES](#card-9)
- [650 · EXEC PROBE PATTERN](#card-10)
- [651 · TCP PROBE PATTERN](#card-11)
- [652 · INITIAL DELAY SECONDS](#card-12)
- [653 · PERIOD SECONDS](#card-13)
- [654 · TIMEOUT SECONDS](#card-14)
- [655 · FAILURE THRESHOLD](#card-15)
- [656 · MANUAL PROBE TESTING](#card-16)
- [657 · PROBE DEBUGGING INSIDE CONTAINER](#card-17)
- [658 · LIVENESS CAN CREATE CRASHLOOPBACKOFF](#card-18)
- [659 · READINESS CAN CREATE “INVISIBLE FAILURE”](#card-19)
- [660 · THE BIGGEST PROBE SECRET](#card-20)

## Card 1

**641 · READINESS PROBE = TRAFFIC CONTROL**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE RULE
Readiness determines:
Can this Pod receive traffic?

HUGE RESULT
Failing readiness:
Pod removed from Service endpoints
~~~~

[Source · page 182](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=182)

</details>


## Card 2

**642 · LIVENESS PROBE = RESTART CONTROL**

<details>
<summary>Show notes</summary>

~~~~text
Critical distinction.

HUGE RULE
Liveness determines:
Should Kubernetes restart this container?

HUGE RESULT
Failing liveness:
container restart
~~~~

[Source · page 182](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=182)

</details>


## Card 3

**643 · STARTUP PROBE = SLOW APP PROTECTION**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE PURPOSE
Protects slow apps during startup.

HUGE BENEFIT
Prevents:
liveness probe killing app too early
~~~~

[Source · page 182](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=182)

</details>


## Card 4

**644 · READINESS PROBE PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Extremely common.

PATTERN
           readinessProbe:

httpGet:
path: /health
port: 8080

HUGE TRAPS
wrong path = VERY HIGH
wrong port = VERY HIGH
~~~~

[Source · page 183](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=183)

</details>


## Card 5

**645 · LIVENESS PROBE PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
           livenessProbe:

httpGet:
path: /healthz
port: 8080

HUGE TRAP
Probe too aggressive.
~~~~

[Source · page 183](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=183)

</details>


## Card 6

**646 · PROBE DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

FLOW
           k describe pod
           k logs pod

LOOK FOR
probe failed
inside Events.
~~~~

[Source · page 183](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=183)

</details>


## Card 7

**647 · THE BIGGEST READINESS LESSON**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RULE
Pod can be:
Running
but:
not Ready

HUGE RESULT
Service appears broken.
~~~~

[Source · page 183](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=183)

</details>


## Card 8

**648 · READINESS + ENDPOINTS CONNECTION**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE RULE
Only Ready Pods appear in:
          k get endpoints

HUGE DEBUGGING BENEFIT
Endpoints instantly reveal readiness problems.
~~~~

[Source · page 184](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=184)

</details>


## Card 9

**649 · COMMON PROBE TYPES**

<details>
<summary>Show notes</summary>

~~~~text
Important.

TYPES
httpGet = HTTP apps
tcpSocket = open port check
exec = custom commands
~~~~

[Source · page 184](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=184)

</details>


## Card 10

**650 · EXEC PROBE PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Common.

PATTERN
          exec:

command:
- cat
- /tmp/healthy

HUGE USE CASE
Custom health logic.
~~~~

[Source · page 184](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=184)

</details>


## Card 11

**651 · TCP PROBE PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Less common but important.

PATTERN
          tcpSocket:

port: 3306

HUGE USE CASE
Database/socket checks.
~~~~

[Source · page 184](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=184)

</details>


## Card 12

**652 · INITIAL DELAY SECONDS**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST traps.

HUGE RULE
Without enough delay:
healthy apps may restart forever

COMMON FIX
         initialDelaySeconds: 30
~~~~

[Source · page 184](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=184)

</details>


## Card 13

**653 · PERIOD SECONDS**

<details>
<summary>Show notes</summary>

~~~~text
Important tuning field.

HUGE ROLE
Controls:
how often probe runs

HUGE TRAP
Too frequent probes increase instability.
~~~~

[Source · page 185](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=185)

</details>


## Card 14

**654 · TIMEOUT SECONDS**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RULE
Slow apps may fail if timeout too small.

COMMON FIX
         timeoutSeconds: 5
~~~~

[Source · page 185](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=185)

</details>


## Card 15

**655 · FAILURE THRESHOLD**

<details>
<summary>Show notes</summary>

~~~~text
Important concept.

HUGE ROLE
How many failures before Kubernetes reacts.

HUGE BENEFIT
Avoids false positives.
~~~~

[Source · page 185](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=185)

</details>


## Card 16

**656 · MANUAL PROBE TESTING**

<details>
<summary>Show notes</summary>

~~~~text
Very important exam habit.

INSIDE POD
         wget -qO- localhost:8080/health

HUGE BENEFIT

Tests real behavior directly.
~~~~

[Source · page 185](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=185)

</details>


## Card 17

**657 · PROBE DEBUGGING INSIDE CONTAINER**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

ALWAYS CHECK
path = typo
port = mismatch
startup time = too slow
app logs = real failure
~~~~

[Source · page 186](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=186)

</details>


## Card 18

**658 · LIVENESS CAN CREATE CRASHLOOPBACKOFF**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE RESULT
Bad liveness probe may cause:
infinite restart loop

HUGE FLOW
            k logs --previous
            k describe pod
~~~~

[Source · page 186](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=186)

</details>


## Card 19

**659 · READINESS CAN CREATE “INVISIBLE FAILURE”**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RESULT
Pod appears healthy…
but receives:
zero traffic

HUGE CLUE
            k get endpoints

shows missing Pod.
~~~~

[Source · page 186](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=186)

</details>


## Card 20

**660 · THE BIGGEST PROBE SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD probe problems are NOT complicated.
They are usually:
wrong path
wrong port
bad timing
The strongest candidates immediately connect:
symptom
→
probe type
→

endpoint behavior
→
fast verification
~~~~

[Source · page 186](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=186)

</details>
