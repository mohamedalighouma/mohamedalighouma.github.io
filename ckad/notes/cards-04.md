[← Study index](README.md) · [All cards](patterns.md)

# Troubleshooting patterns

- [61 · THE MOST IMPORTANT CKAD PATTERNS](#card-1)
- [62 · THE REAL EXAM SECRET](#card-2)
- [63 · EVERYTHING LOOKS CORRECT… BUT SERVICE STILL FAILS](#card-3)
- [64 · POD READY = FALSE](#card-4)
- [65 · WRONG CONTAINER DEBUGGING](#card-5)
- [66 · PORT FORWARDING QUESTIONS](#card-6)
- [67 · WRONG NAMESPACE](#card-7)
- [68 · SECRET EXISTS BUT APP STILL FAILS](#card-8)
- [69 · CONFIGMAP EXISTS BUT ENV VAR EMPTY](#card-9)
- [70 · WRONG YAML INDENTATION](#card-10)
- [71 · PROBE CONFIGURATION TRAPS](#card-11)
- [72 · STARTUPPROBE QUESTIONS](#card-12)
- [73 · WRONG COMMAND / ARGS](#card-13)
- [74 · OOMKILLED](#card-14)
- [75 · UNSCHEDULABLE PODS](#card-15)
- [76 · TAINTS & TOLERATIONS](#card-16)
- [77 · NETWORKPOLICY DNS TRAP](#card-17)
- [78 · WRONG LABELS](#card-18)
- [79 · DEPLOYMENT EXISTS BUT NO PODS](#card-19)
- [80 · REPLICASET EXISTS BUT NO PODS](#card-20)

## Card 1

**61 · THE MOST IMPORTANT CKAD PATTERNS**

<details>
<summary>Show notes</summary>

~~~~text
Pod issue?

describe + logs

Service issue?

endpoints + labels

RBAC issue?

auth can-i

Network issue?

nslookup + wget

Restart issue?

logs --previous
~~~~

[Source · page 18](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=18)

</details>


## Card 2

**62 · THE REAL EXAM SECRET**

<details>
<summary>Show notes</summary>

~~~~text
CKAD is mostly:

Recognizing repeated failure patterns

NOT advanced Kubernetes theory.

That’s why:

fast debugging workflow

is the REAL superpower.
~~~~

[Source · page 18](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=18)

</details>


## Card 3

**63 · EVERYTHING LOOKS CORRECT… BUT SERVICE STILL FAILS**

<details>
<summary>Show notes</summary>

~~~~text
CHECK THIS IMMEDIATELY
      k get endpoints

WHY?

Endpoints = REAL Pods behind Service

IMPORTANT

Endpoints empty

means:

Service has no working backend
~~~~

[Source · page 19](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=19)

</details>


## Card 4

**64 · POD READY = FALSE**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k get pods

Look carefully:

READY

IMPORTANT

1/1 = Ready
0/1 = Not Ready

HUGE TRAP

People only look at:

STATUS=Running
~~~~

[Source · page 19](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=19)

</details>


## Card 5

**65 · WRONG CONTAINER DEBUGGING**

<details>
<summary>Show notes</summary>

~~~~text
HUGE TRAP
      k logs pod

shows wrong container.

FIX
      k logs pod -c container-name

CHECK CONTAINERS
      k describe pod
~~~~

[Source · page 19](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=19)

</details>


## Card 6

**66 · PORT FORWARDING QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

Port-forward bypasses Service problems.

TEST
      k port-forward pod/nginx 8080:80

Then:
       localhost:8080

HUGE DEBUGGING HACK

If port-forward works:

App is healthy

Problem likely:

Service
Ingress
NetworkPolicy
~~~~

[Source · page 19](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=19)

</details>


## Card 7

**67 · WRONG NAMESPACE**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOMS

Resource not found

CHECK
       kubectl config view --minify

or:
       k get pods -A

FIX
       -n namespace
~~~~

[Source · page 20](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=20)

</details>


## Card 8

**68 · SECRET EXISTS BUT APP STILL FAILS**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TRAP

Wrong secret key.

CHECK
       k get secret secret-name -o yaml

VERIFY KEY
       data:

       password:

NOT:
       passwd:

FIX
       secretKeyRef:

key:
~~~~

[Source · page 20](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=20)

</details>


## Card 9

**69 · CONFIGMAP EXISTS BUT ENV VAR EMPTY**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TRAP
       env:

instead of:
       envFrom:

CHECK INSIDE POD
       k exec pod -- env

FIX

Use correct injection type.
~~~~

[Source · page 20](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=20)

</details>


## Card 10

**70 · WRONG YAML INDENTATION**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

2 spaces
NO tabs

MOST COMMON ERRORS

volumeMounts
env
probes
resources

HUGE LIFE SAVER

Generate YAML FIRST.
~~~~

[Source · page 21](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=21)

</details>


## Card 11

**71 · PROBE CONFIGURATION TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
WRONG
      livenessProbe:

checking endpoint healthy after 60 seconds.

RESULT

Container killed before startup.

FIX

initialDelaySeconds

or:
      startupProbe

HUGE RULE

StartupProbe protects slow apps.
~~~~

[Source · page 21](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=21)

</details>


## Card 12

**72 · STARTUPPROBE QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
PURPOSE

Delay liveness checks until app starts.

MOST COMMON TRAP

Only configuring liveness.

RESULT

Infinite restart loop.

FIX
      startupProbe:
~~~~

[Source · page 21](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=21)

</details>


## Card 13

**73 · WRONG COMMAND / ARGS**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE
      command: ["sleep"]

      args: ["hello"]

CHECK

      k logs pod --previous

FIX

Correct command.
~~~~

[Source · page 21](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=21)

</details>


## Card 14

**74 · OOMKILLED**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOM

Reason: OOMKilled

MEANING

Memory limit too low.

CHECK
      k describe pod

FIX
      resources:

      limits:

      memory:
~~~~

[Source · page 22](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=22)

</details>


## Card 15

**75 · UNSCHEDULABLE PODS**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k describe pod

MOST COMMON MESSAGES

Insufficient cpu
Insufficient memory

FIX

Reduce requests.
~~~~

[Source · page 22](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=22)

</details>


## Card 16

**76 · TAINTS & TOLERATIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

Taints repel Pods.

CHECK NODE
      k describe node

CHECK FOR

NoSchedule

FIX

Add toleration.
~~~~

[Source · page 22](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=22)

</details>


## Card 17

**77 · NETWORKPOLICY DNS TRAP**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOMS

wget service-name fails

REAL ISSUE

DNS blocked.

TEST
      k exec pod -- nslookup kubernetes.default

FIX
      53 TCP/UDP
~~~~

[Source · page 22](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=22)

</details>


## Card 18

**78 · WRONG LABELS**

<details>
<summary>Show notes</summary>

~~~~text
Labels are EVERYTHING in Kubernetes.

HUGE RULE

When things fail:
      k get pods --show-labels
~~~~

[Source · page 23](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=23)

</details>


## Card 19

**79 · DEPLOYMENT EXISTS BUT NO PODS**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k get deployment

      k describe deployment

CHECK REPLICASET
      k get rs
~~~~

[Source · page 23](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=23)

</details>


## Card 20

**80 · REPLICASET EXISTS BUT NO PODS**

<details>
<summary>Show notes</summary>

~~~~text
CHECK EVENTS
      k describe rs
~~~~

[Source · page 23](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=23)

</details>
