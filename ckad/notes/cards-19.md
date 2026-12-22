[← Study index](README.md) · [All cards](patterns.md)

# Running but unavailable

- [361 · THE “RUNNING POD” TRAP](#card-1)
- [362 · THE “SERVICE EXISTS” TRAP](#card-2)
- [363 · THE “INGRESS IS BROKEN” TRAP](#card-3)
- [364 · THE “YAML LOOKS GOOD” TRAP](#card-4)
- [365 · THE “NO LOGS” TRAP](#card-5)
- [366 · THE “PORT CONFUSION” TRAP](#card-6)
- [367 · THE “LABEL MISMATCH” TRAP](#card-7)
- [368 · THE “DNS VS NETWORK” TRAP](#card-8)
- [369 · THE “FORBIDDEN” TRAP](#card-9)
- [370 · THE “PROBE KILLS HEALTHY APP” TRAP](#card-10)
- [371 · THE “MULTI-CONTAINER CONFUSION” TRAP](#card-11)
- [372 · THE “PVC BLOCKS EVERYTHING” TRAP](#card-12)
- [373 · THE “NETWORKPOLICY BLOCKS DNS” TRAP](#card-13)
- [374 · THE “HPA DOES NOTHING” TRAP](#card-14)
- [375 · THE “WRONG CONTEXT” TRAP](#card-15)
- [376 · THE “WAITING TOO LONG” TRAP](#card-16)
- [377 · THE “TOO MUCH YAML” TRAP](#card-17)
- [378 · THE “MEMORIZATION” TRAP](#card-18)
- [379 · THE “RANDOM DEBUGGING” TRAP](#card-19)
- [380 · THE BIGGEST HIDDEN CKAD SECRET](#card-20)

## Card 1

**361 · THE “RUNNING POD” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
WRONG ASSUMPTION

Pod Running = app healthy

ALWAYS CHECK
   k get pods

IMPORTANT COLUMN

READY

NOT just STATUS.

HUGE LESSON

A Pod can be:

Running but failing readiness
~~~~

[Source · page 87](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=87)

</details>


## Card 2

**362 · THE “SERVICE EXISTS” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
WRONG ASSUMPTION

Service exists = traffic works

ALWAYS CHECK
   k get endpoints

HUGE RULE

Endpoints determine real routing
~~~~

[Source · page 87](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=87)

</details>


## Card 3

**363 · THE “INGRESS IS BROKEN” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
REALITY

Most Ingress issues are actually:

Service/backend issues
ALWAYS DEBUG IN THIS ORDER

Ingress
→ Service
→ Endpoints
→ Pods
~~~~

[Source · page 87](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=87)

</details>


## Card 4

**364 · THE “YAML LOOKS GOOD” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
YAML can LOOK correct while:

wrong namespace
wrong labels

wrong ports

HUGE RULE

Never trust YAML visually.
VERIFY behavior.
~~~~

[Source · page 87](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=87)

</details>


## Card 5

**365 · THE “NO LOGS” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
WRONG COMMAND
   k logs pod

CORRECT FOR RESTARTS
   k logs pod --previous

HUGE LESSON

Crash cause often exists ONLY there.
~~~~

[Source · page 88](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=88)

</details>


## Card 6

**366 · THE “PORT CONFUSION” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
THERE ARE MULTIPLE PORTS

containerPort
targetPort
port
nodePort

HUGE TRAP

Mixing them.
~~~~

[Source · page 88](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=88)

</details>


## Card 7

**367 · THE “LABEL MISMATCH” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

Selectors must match EXACTLY.
DEBUG
   k get pods --show-labels

   k describe svc
~~~~

[Source · page 88](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=88)

</details>


## Card 8

**368 · THE “DNS VS NETWORK” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
HUGE DIFFERENCE

DNS fail → name resolution
timeout → connectivity
refused → app/port

TEST
   nslookup

   wget
~~~~

[Source · page 88](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=88)

</details>


## Card 9

**369 · THE “FORBIDDEN” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
CANDIDATES OFTEN THINK

RBAC only
BUT ALSO POSSIBLE

ResourceQuota
PodSecurity

LimitRange

CHECK
      kubectl auth can-i

      k describe quota
~~~~

[Source · page 88](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=88)

</details>


## Card 10

**370 · THE “PROBE KILLS HEALTHY APP” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
ROOT ISSUE

App startup slower than probe timing.

FIX

initialDelaySeconds

or:

startupProbe
~~~~

[Source · page 89](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=89)

</details>


## Card 11

**371 · THE “MULTI-CONTAINER CONFUSION” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
HUGE ISSUE

Wrong container inspected.

ALWAYS CHECK
      k describe pod

USE
      k logs pod -c container
~~~~

[Source · page 89](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=89)

</details>


## Card 12

**372 · THE “PVC BLOCKS EVERYTHING” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

Pod may look broken…

but real issue is:

PVC Pending

CHECK
      k get pvc
~~~~

[Source · page 89](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=89)

</details>


## Card 13

**373 · THE “NETWORKPOLICY BLOCKS DNS” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
RESULT

Everything appears broken:

Services
Ingress
external calls

REAL ISSUE

DNS blocked.
TEST
      nslookup kubernetes.default
~~~~

[Source · page 89](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=89)

</details>


## Card 14

**374 · THE “HPA DOES NOTHING” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST ROOT CAUSE

Missing CPU requests.
HUGE RULE

HPA calculates scaling from:

requests.cpu
~~~~

[Source · page 89](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=89)

</details>


## Card 15

**375 · THE “WRONG CONTEXT” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
Disaster-level mistake.

HUGE RULE

Always verify:
   kubectl config current-context

WRONG CONTEXT =

zero points
even with perfect YAML.
~~~~

[Source · page 90](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=90)

</details>


## Card 16

**376 · THE “WAITING TOO LONG” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

If stuck:

move on aggressively
WHY?

One hard task can cost:

multiple easy tasks
~~~~

[Source · page 90](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=90)

</details>


## Card 17

**377 · THE “TOO MUCH YAML” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
BAD

Writing huge manifests manually.

BETTER

Generate:
   --dry-run=client -o yaml

then edit ONLY relevant parts.
~~~~

[Source · page 90](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=90)

</details>


## Card 18

**378 · THE “MEMORIZATION” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
WEAK CANDIDATES

memorize endlessly

STRONG CANDIDATES

Use:
   kubectl explain

HUGE BENEFIT

Less cognitive overload.
~~~~

[Source · page 90](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=90)

</details>


## Card 19

**379 · THE “RANDOM DEBUGGING” TRAP**

<details>
<summary>Show notes</summary>

~~~~text
BAD

jumping randomly everywhere

ELITE STRATEGY

Use repeatable loops.

EXAMPLE
   k get pods

   k describe pod

   k logs

   k logs --previous
~~~~

[Source · page 90](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=90)

</details>


## Card 20

**380 · THE BIGGEST HIDDEN CKAD SECRET**

<details>
<summary>Show notes</summary>

~~~~text
The exam is heavily designed around:

pattern repetition
Candidates who pass comfortably develop:

instant recognition reflexes
instead of:

slow trial-and-error debugging

That creates:

speed
clarity
high scores
~~~~

[Source · page 91](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=91)

</details>
