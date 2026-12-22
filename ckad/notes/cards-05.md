[← Study index](README.md) · [All cards](patterns.md)

# Admission and scheduling

- [81 · ADMISSION CONTROL FAILURES](#card-1)
- [82 · SERVICEACCOUNT QUESTIONS](#card-2)
- [83 · HELM QUESTIONS](#card-3)
- [84 · CRONJOB QUESTIONS](#card-4)
- [85 · kubectl explain — THE EXAM WEAPON](#card-5)
- [86 · THE MOST IMPORTANT UNIVERSAL CHECKLIST](#card-6)
- [87 · THE MOST IMPORTANT EXAM SECRET](#card-7)
- [88 · POD CAN’T CONNECT TO SERVICE](#card-8)
- [89 · POD CAN RESOLVE DNS BUT CONNECTION REFUSED](#card-9)
- [90 · APP WORKS LOCALLY BUT NOT THROUGH SERVICE](#card-10)
- [91 · DEPLOYMENT HAS AVAILABLE REPLICAS = 0](#card-11)
- [92 · REPLICASET KEEPS CREATING/DELETING PODS](#card-12)
- [93 · READINESS VS LIVENESS CONFUSION](#card-13)
- [94 · STARTUPPROBE SAVES EVERYTHING](#card-14)
- [95 · PROBE PATH TRAPS](#card-15)
- [96 · WRONG CONTAINER NAME](#card-16)
- [97 · EMPTYDIR SHARING FAILS](#card-17)
- [98 · CONFIGMAP NOT UPDATING INSIDE POD](#card-18)
- [99 · SECRET ENV VAR NOT PRESENT](#card-19)
- [100 · NETWORKPOLICY ALLOWS INGRESS BUT NOT EGRESS](#card-20)

## Card 1

**81 · ADMISSION CONTROL FAILURES**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOMS

Forbidden
violates policy

FIX
      securityContext:
~~~~

[Source · page 23](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=23)

</details>


## Card 2

**82 · SERVICEACCOUNT QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

Pods use default SA unless specified.

CHECK
      k describe pod

Look:

Service Account:

HUGE TRAP

Wrong namespace ServiceAccount.
~~~~

[Source · page 23](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=23)

</details>


## Card 3

**83 · HELM QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
MOST IMPORTANT COMMANDS
      helm list

      helm status

      helm history

      helm rollback

CHECK
      helm list -A
~~~~

[Source · page 23](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=23)

</details>


## Card 4

**84 · CRONJOB QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
HUGE TIME WASTER

Waiting for schedule.

FAST TEST
      kubectl create job --from=cronjob/name test-job
~~~~

[Source · page 24](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=24)

</details>


## Card 5

**85 · kubectl explain — THE EXAM WEAPON**

<details>
<summary>Show notes</summary>

~~~~text
USE
      kubectl explain pod.spec.containers.resources

HUGE ADVANTAGE

Faster than docs.
~~~~

[Source · page 24](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=24)

</details>


## Card 6

**86 · THE MOST IMPORTANT UNIVERSAL CHECKLIST**

<details>
<summary>Show notes</summary>

~~~~text
1
      k get pods

2
      k describe pod

3
      k logs pod

If restart:
      k logs pod --previous

4
      k get svc

      k get endpoints

5
      k get events

6
      kubectl auth can-i
~~~~

[Source · page 24](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=24)

</details>


## Card 7

**87 · THE MOST IMPORTANT EXAM SECRET**

<details>
<summary>Show notes</summary>

~~~~text
CKAD is mostly:

Repeated debugging patterns

NOT deep Kubernetes theory.

People who pass fastest:

recognize patterns instantly
~~~~

[Source · page 24](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=24)

</details>


## Card 8

**88 · POD CAN’T CONNECT TO SERVICE**

<details>
<summary>Show notes</summary>

~~~~text
FIRST QUESTION

Does DNS work?

TEST
     k exec pod -- nslookup service-name

IF DNS FAILS

Wrong namespace ~50%
NetworkPolicy blocks DNS ~40%
Typo ~10%

IF DNS WORKS
     k exec pod -- wget -qO- service-name

IF wget FAILS

Service endpoints empty ~70%
Wrong targetPort ~20%
NetworkPolicy ~10%

CHECK
     k get endpoints
~~~~

[Source · page 25](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=25)

</details>


## Card 9

**89 · POD CAN RESOLVE DNS BUT CONNECTION REFUSED**

<details>
<summary>Show notes</summary>

~~~~text
HUGE CLUE

DNS works.
Network works.
BUT app not listening.

CHECK
     k describe svc

     k describe pod

HUGE TRAP
     targetPort: 8080

     containerPort: 80

Mismatch.
~~~~

[Source · page 25](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=25)

</details>


## Card 10

**90 · APP WORKS LOCALLY BUT NOT THROUGH SERVICE**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST HIDDEN ISSUE
     127.0.0.1

instead of:

      0.0.0.0

RESULT

Service cannot reach app.

CHECK
      k logs pod
~~~~

[Source · page 25](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=25)

</details>


## Card 11

**91 · DEPLOYMENT HAS AVAILABLE REPLICAS = 0**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k describe deployment

ROOT CAUSES

Readiness failing ~50%
Pods crashing ~30%
Image issue ~20%

HUGE LESSON

Deployment exists ≠ app healthy.
~~~~

[Source · page 26](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=26)

</details>


## Card 12

**92 · REPLICASET KEEPS CREATING/DELETING PODS**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k get pods -w

Watch lifecycle.
~~~~

[Source · page 26](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=26)

</details>


## Card 13

**93 · READINESS VS LIVENESS CONFUSION**

<details>
<summary>Show notes</summary>

~~~~text
READINESS

traffic

LIVENESS

restart

HUGE EXAM TRAP

Using liveness for startup delays.

FIX
      startupProbe:

or:
      initialDelaySeconds:
~~~~

[Source · page 26](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=26)

</details>


## Card 14

**94 · STARTUPPROBE SAVES EVERYTHING**

<details>
<summary>Show notes</summary>

~~~~text
WHEN TO USE

Slow startup apps.

BIG RULE

StartupProbe disables liveness until startup succeeds.
~~~~

[Source · page 26](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=26)

</details>


## Card 15

**95 · PROBE PATH TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE
      /healthz

Probe checks:

      /health

RESULT

Probe fails forever.

CHECK
      k describe pod

FIX

Correct path.
~~~~

[Source · page 26](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=26)

</details>


## Card 16

**96 · WRONG CONTAINER NAME**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOMS

container not found

CHECK
      k describe pod

FIX
      k logs pod -c exact-name
~~~~

[Source · page 27](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=27)

</details>


## Card 17

**97 · EMPTYDIR SHARING FAILS**

<details>
<summary>Show notes</summary>

~~~~text
ROOT CAUSES

Different volume names ~60%
Wrong mountPath ~40%

CHECK
      k describe pod

HUGE RULE

Containers MUST mount same volume name.
~~~~

[Source · page 27](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=27)

</details>


## Card 18

**98 · CONFIGMAP NOT UPDATING INSIDE POD**

<details>
<summary>Show notes</summary>

~~~~text
IMPORTANT

Environment variables do NOT auto-refresh.

BUT

Mounted ConfigMap volumes usually update automatically.

HUGE LESSON
      env = NO auto update

      mounted volume = YES auto update
~~~~

[Source · page 27](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=27)

</details>


## Card 19

**99 · SECRET ENV VAR NOT PRESENT**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k get secret -o yaml

VERIFY INSIDE POD
      k exec pod -- env
~~~~

[Source · page 27](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=27)

</details>


## Card 20

**100 · NETWORKPOLICY ALLOWS INGRESS BUT NOT EGRESS**

<details>
<summary>Show notes</summary>

~~~~text
RESULT

Pod receives traffic.
BUT cannot call other services.

CHECK
      k describe netpol

HUGE LESSON

Policies affect BOTH:

Ingress
Egress
~~~~

[Source · page 27](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=27)

</details>
