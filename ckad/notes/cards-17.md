[← Study index](README.md) · [All cards](patterns.md)

# Shell efficiency

- [321 · NEVER TYPE LONG COMMANDS TWICE](#card-1)
- [322 · TAB COMPLETION IS A SUPERPOWER](#card-2)
- [323 · COPY RESOURCE NAMES FROM QUESTION](#card-3)
- [324 · USE IMPERATIVE COMMANDS FIRST](#card-4)
- [325 · GENERATE YAML — DON’T START EMPTY](#card-5)
- [326 · EDIT ONLY WHAT MATTERS](#card-6)
- [327 · USE kubectl explain INSTEAD OF MEMORY](#card-7)
- [328 · USE SHORT DEBUG LOOPS](#card-8)
- [329 · ALWAYS CHECK EVENTS EARLY](#card-9)
- [330 · USE k get endpoints CONSTANTLY](#card-10)
- [331 · DEBUG INSIDE THE POD](#card-11)
- [332 · USE TEMP DEBUG PODS](#card-12)
- [333 · TEST CRONJOBS IMMEDIATELY](#card-13)
- [334 · VERIFY AFTER EVERY TASK](#card-14)
- [335 · STOP OVER-DEBUGGING](#card-15)
- [336 · MOVE ON AGGRESSIVELY](#card-16)
- [337 · USE MENTAL PATTERN MATCHING](#card-17)
- [338 · MINIMIZE CONTEXT SWITCHING](#card-18)
- [339 · THE “5-MINUTE RECOVERY” TRICK](#card-19)
- [340 · THE REAL CKAD EXAM SECRET](#card-20)

## Card 1

**321 · NEVER TYPE LONG COMMANDS TWICE**

<details>
<summary>Show notes</summary>

~~~~text
Huge waste of time.
USE HISTORY
      history

or:
      CTRL + R

HUGE BENEFIT

Instant command recall.
~~~~

[Source · page 77](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=77)

</details>


## Card 2

**322 · TAB COMPLETION IS A SUPERPOWER**

<details>
<summary>Show notes</summary>

~~~~text
USE TAB FOR
pod names
namespaces
deployments
HUGE RULE
Typing manually causes:

time loss + mistakes
~~~~

[Source · page 77](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=77)

</details>


## Card 3

**323 · COPY RESOURCE NAMES FROM QUESTION**

<details>
<summary>Show notes</summary>

~~~~text
HUGE TRAP

Typos.
BAD

typing from memory
BETTER
copy/paste exact names
~~~~

[Source · page 77](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=77)

</details>


## Card 4

**324 · USE IMPERATIVE COMMANDS FIRST**

<details>
<summary>Show notes</summary>

~~~~text
FAST EXAMPLES
      k create deployment web --image=nginx

      k expose deployment web --port=80

      k scale deployment web --replicas=3

HUGE LESSON

Imperative commands save:

massive YAML time
~~~~

[Source · page 77](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=77)

</details>


## Card 5

**325 · GENERATE YAML — DON’T START EMPTY**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE
   k run nginx --image=nginx --dry-run=client -o yaml > pod.yaml

HUGE BENEFITS
Avoid:
indentation errors
schema mistakes
apiVersion mistakes
~~~~

[Source · page 77](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=77)

</details>


## Card 6

**326 · EDIT ONLY WHAT MATTERS**

<details>
<summary>Show notes</summary>

~~~~text
BAD STRATEGY
Reading/editing entire YAML.
BETTER STRATEGY

Find ONLY:
resources
volumes
probes
env
labels
HUGE BENEFIT

Less mental overload.
~~~~

[Source · page 78](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=78)

</details>


## Card 7

**327 · USE kubectl explain INSTEAD OF MEMORY**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLES
   kubectl explain pod.spec

   kubectl explain pod.spec.containers

   kubectl explain pod.spec.volumes

HUGE LESSON
Do not waste brain RAM memorizing everything.
~~~~

[Source · page 78](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=78)

</details>


## Card 8

**328 · USE SHORT DEBUG LOOPS**

<details>
<summary>Show notes</summary>

~~~~text
UNIVERSAL LOOP
   k get pods

   k describe pod

   k logs

   k logs --previous

NETWORK LOOP
   k get svc

   k get endpoints

   nslookup

   wget

HUGE BENEFIT

Predictable debugging.
~~~~

[Source · page 78](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=78)

</details>


## Card 9

**329 · ALWAYS CHECK EVENTS EARLY**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

Events often reveal exact failure
COMMAND
   k describe pod

LOOK FOR

Events:
~~~~

[Source · page 79](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=79)

</details>


## Card 10

**330 · USE k get endpoints CONSTANTLY**

<details>
<summary>Show notes</summary>

~~~~text
WHY?
Because endpoints reveal:

actual backend connectivity
HUGE RULE

No endpoints = broken Service routing
~~~~

[Source · page 79](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=79)

</details>


## Card 11

**331 · DEBUG INSIDE THE POD**

<details>
<summary>Show notes</summary>

~~~~text
USE
   k exec -it pod -- sh

TEST INSIDE
env vars
DNS
HTTP
files
HUGE BENEFIT

Real visibility.
~~~~

[Source · page 79](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=79)

</details>


## Card 12

**332 · USE TEMP DEBUG PODS**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE
   k run debug --rm -it --image=busybox -- sh

USE FOR
network tests
DNS tests
Service tests
~~~~

[Source · page 79](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=79)

</details>


## Card 13

**333 · TEST CRONJOBS IMMEDIATELY**

<details>
<summary>Show notes</summary>

~~~~text
DO NOT WAIT
for schedule.
TEST DIRECTLY
   kubectl create job --from=cronjob/name test
~~~~

[Source · page 79](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=79)

</details>


## Card 14

**334 · VERIFY AFTER EVERY TASK**

<details>
<summary>Show notes</summary>

~~~~text
HUGE MISTAKE

Creating resources without verification.
ALWAYS VERIFY

   k get

   k describe

   k logs

HUGE LESSON

Verification = exam points.
~~~~

[Source · page 79](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=79)

</details>


## Card 15

**335 · STOP OVER-DEBUGGING**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE
If issue obvious:

fix immediately
BAD
30 minutes investigating selector typo.
~~~~

[Source · page 80](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=80)

</details>


## Card 16

**336 · MOVE ON AGGRESSIVELY**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

If stuck:

move on fast
WHY?
One hard task can destroy:

multiple easy tasks
~~~~

[Source · page 80](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=80)

</details>


## Card 17

**337 · USE MENTAL PATTERN MATCHING**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLES

CrashLoopBackOff → logs --previous
No endpoints → labels/selectors
Pending → PVC/resources
Forbidden → RBAC/quota
404 ingress → host/path
HUGE BENEFIT
Less thinking.

More speed.
~~~~

[Source · page 80](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=80)

</details>


## Card 18

**338 · MINIMIZE CONTEXT SWITCHING**

<details>
<summary>Show notes</summary>

~~~~text
BAD

Jumping randomly:
pods → ingress → RBAC → PVC → logs
BETTER
Stay in one debug flow.
HUGE BENEFIT

Lower ADHD cognitive overload.
~~~~

[Source · page 80](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=80)

</details>


## Card 19

**339 · THE “5-MINUTE RECOVERY” TRICK**

<details>
<summary>Show notes</summary>

~~~~text
IF PANICKING

Do:
1 easy question

first.
HUGE BENEFIT

Restores confidence.
~~~~

[Source · page 80](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=80)

</details>


## Card 20

**340 · THE REAL CKAD EXAM SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Top candidates are not necessarily:
better Kubernetes engineers

They are better at:
time management
pattern recognition
systematic troubleshooting
That creates:

speed
clarity
high scores
~~~~

[Source · page 81](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=81)

</details>
