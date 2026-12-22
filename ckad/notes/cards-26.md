[← Study index](README.md) · [All cards](patterns.md)

# Selectors and ports

- [501 · SERVICE SELECTOR DOES NOT MATCH POD LABELS](#card-1)
- [502 · WRONG `targetPort`](#card-2)
- [503 · POD RUNNING BUT NOT READY](#card-3)
- [504 · FORGETTING `--previous`](#card-4)
- [505 · WRONG NAMESPACE](#card-5)
- [506 · FORGETTING TO VERIFY](#card-6)
- [507 · USING WRONG CONTAINER LOGS](#card-7)
- [508 · NETWORKPOLICY LABEL MISMATCH](#card-8)
- [509 · FORGETTING DNS IN NETWORKPOLICY](#card-9)
- [510 · PVC EXISTS BUT NEVER BINDS](#card-10)
- [511 · WRONG IMAGE TAG](#card-11)
- [512 · BAD YAML INDENTATION](#card-12)
- [513 · READINESS/LIVENESS CONFUSION](#card-13)
- [514 · MOUNT PATH TYPO](#card-14)
- [515 · WRONG SECRET/CONFIGMAP KEY](#card-15)
- [516 · NODESELECTOR WITH NO MATCHING NODE](#card-16)
- [517 · RBAC BOUND TO WRONG SUBJECT](#card-17)
- [518 · FORGETTING HOST HEADER IN INGRESS TESTS](#card-18)
- [519 · PANIC EDITING](#card-19)
- [520 · THE BIGGEST CKAD TRAP SECRET](#card-20)

## Card 1

**501 · SERVICE SELECTOR DOES NOT MATCH POD LABELS**

<details>
<summary>Show notes</summary>

~~~~text
The KING of CKAD traps.

SYMPTOM

Service exists
but app unreachable

CHECK
        k get svc
        k get endpoints
        k get pods --show-labels

HUGE CLUE

Endpoints:
~~~~

[Source · page 141](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=141)

</details>


## Card 2

**502 · WRONG `targetPort`**

<details>
<summary>Show notes</summary>

~~~~text
EXTREMELY common.

EXAMPLE

Service:

targetPort: 8080

Pod:

containerPort: 80

RESULT

Traffic broken.

HUGE FIX

Match:

targetPort ↔ actual container port
~~~~

[Source · page 141](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=141)

</details>


## Card 3

**503 · POD RUNNING BUT NOT READY**

<details>
<summary>Show notes</summary>

~~~~text
Massive exam trap.

HUGE LESSON

Running ≠ receiving traffic

CHECK
         k get pods

LOOK FOR

0/1

MOST COMMON CAUSES
         Cause                       Frequency
         readiness path typo         VERY HIGH
         wrong port                  VERY HIGH
~~~~

[Source · page 142](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=142)

</details>


## Card 4

**504 · FORGETTING `--previous`**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

WRONG
         k logs pod

RIGHT
         k logs pod --previous

for restarted containers.

HUGE LESSON

Crash logs may already be gone.
~~~~

[Source · page 142](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=142)

</details>


## Card 5

**505 · WRONG NAMESPACE**

<details>
<summary>Show notes</summary>

~~~~text
One of the MOST painful mistakes.

HUGE RULE

Correct solution in wrong namespace:

fails grading

ALWAYS CHECK
        kubectl config current-context
~~~~

[Source · page 143](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=143)

</details>


## Card 6

**506 · FORGETTING TO VERIFY**

<details>
<summary>Show notes</summary>

~~~~text
Massive hidden killer.

HUGE RULE

Never assume.

VERIFY.

MINIMUM
        k get
        k describe

BETTER
        k logs
        k exec
~~~~

[Source · page 143](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=143)

</details>


## Card 7

**507 · USING WRONG CONTAINER LOGS**

<details>
<summary>Show notes</summary>

~~~~text
Very common in sidecars.

HUGE FIX
        k logs pod -c container-name

HUGE TRAP

Default logs may show wrong container.
~~~~

[Source · page 143](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=143)

</details>


## Card 8

**508 · NETWORKPOLICY LABEL MISMATCH**

<details>
<summary>Show notes</summary>

~~~~text
EXTREMELY common.

HUGE RULE

Policies are:

100% label-driven

CHECK
        k get pods --show-labels
~~~~

[Source · page 143](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=143)

</details>


## Card 9

**509 · FORGETTING DNS IN NETWORKPOLICY**

<details>
<summary>Show notes</summary>

~~~~text
Very sneaky.

SYMPTOM

network looks broken

but actually:

DNS blocked

VERIFY
        nslookup kubernetes.default
~~~~

[Source · page 144](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=144)

</details>


## Card 10

**510 · PVC EXISTS BUT NEVER BINDS**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE CHECK
        k get pvc

LOOK FOR

Pending

MOST COMMON CAUSES
          Cause                        Frequency
          no StorageClass              VERY HIGH
          access mode mismatch         HIGH
~~~~

[Source · page 144](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=144)

</details>


## Card 11

**511 · WRONG IMAGE TAG**

<details>
<summary>Show notes</summary>

~~~~text
Painfully common.

HUGE RULE

nginx ≠ nginx:1.25

if question specifies version.

VERIFY
        k describe pod
~~~~

[Source · page 144](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=144)

</details>


## Card 12

**512 · BAD YAML INDENTATION**

<details>
<summary>Show notes</summary>

~~~~text
Very common under stress.

HUGE TRAPS
         Area                       Frequency
         probes                     VERY HIGH
         env                        HIGH
         volumeMounts               HIGH

HUGE STRATEGY

Generate base YAML first.
~~~~

[Source · page 145](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=145)

</details>


## Card 13

**513 · READINESS/LIVENESS CONFUSION**

<details>
<summary>Show notes</summary>

~~~~text
Extremely common.

HUGE DIFFERENCE
         Probe                      Purpose
         readiness                  traffic
         liveness                   restart

HUGE RESULT

Wrong probe type creates chaos.
~~~~

[Source · page 145](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=145)

</details>


## Card 14

**514 · MOUNT PATH TYPO**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE SYMPTOM

file not found

VERIFY INSIDE POD

ls
cat
~~~~

[Source · page 145](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=145)

</details>


## Card 15

**515 · WRONG SECRET/CONFIGMAP KEY**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE TRAP

Resource exists…

but key typo breaks app.

VERIFY
        k get cm -o yaml
        k get secret -o yaml
~~~~

[Source · page 146](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=146)

</details>


## Card 16

**516 · NODESELECTOR WITH NO MATCHING NODE**

<details>
<summary>Show notes</summary>

~~~~text
Classic Pending trap.

VERIFY
        k get nodes --show-labels

HUGE RESULT

Pod Pending forever
~~~~

[Source · page 146](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=146)

</details>


## Card 17

**517 · RBAC BOUND TO WRONG SUBJECT**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE TRAPS
         Mistake                    Frequency
         wrong namespace            VERY HIGH
         wrong ServiceAccount       HIGH

VERIFY
          kubectl auth can-i
~~~~

[Source · page 146](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=146)

</details>


## Card 18

**518 · FORGETTING HOST HEADER IN INGRESS TESTS**

<details>
<summary>Show notes</summary>

~~~~text
EXTREMELY common.

WRONG
          curl ingress-ip

RIGHT
          curl -H "Host: app.example.com"
~~~~

[Source · page 147](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=147)

</details>


## Card 19

**519 · PANIC EDITING**

<details>
<summary>Show notes</summary>

~~~~text
Very dangerous.

HUGE RULE

Do NOT modify:

10 things at once

BETTER

change one thing
verify
~~~~

[Source · page 147](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=147)

</details>


## Card 20

**520 · THE BIGGEST CKAD TRAP SECRET**

<details>
<summary>Show notes</summary>

~~~~text
The exam is usually NOT testing:

advanced Kubernetes theory

It mostly tests:

whether you can avoid common operational mistakes

under:

time pressure
stress
fatigue
~~~~

[Source · page 147](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=147)

</details>
