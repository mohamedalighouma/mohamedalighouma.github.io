[← Study index](README.md) · [All cards](patterns.md)

# Pod status

- [221 · IF POD STATUS = Pending](#card-1)
- [222 · IF POD STATUS = Error](#card-2)
- [223 · IF POD STATUS = CrashLoopBackOff](#card-3)
- [224 · IF POD STATUS = Running BUT APP FAILS](#card-4)
- [225 · IF SERVICE EXISTS BUT APP FAILS](#card-5)
- [226 · IF CONNECTION REFUSED](#card-6)
- [227 · IF DNS FAILS](#card-7)
- [228 · IF NETWORKPOLICY FAILS](#card-8)
- [229 · IF RBAC FAILS](#card-9)
- [230 · IF SECRET FAILS](#card-10)
- [231 · IF CONFIGMAP FAILS](#card-11)
- [232 · IF PVC STUCK PENDING](#card-12)
- [233 · IF MULTI-CONTAINER POD FAILS](#card-13)
- [234 · IF INITCONTAINER STUCK](#card-14)
- [235 · IF CRONJOB FAILS](#card-15)
- [236 · IF HPA DOESN’T SCALE](#card-16)
- [237 · IF INGRESS RETURNS 404](#card-17)
- [238 · IF INGRESS RETURNS 502/503](#card-18)
- [239 · IF YAML KEEPS FAILING](#card-19)
- [240 · THE BIGGEST EXAM ADVANTAGE](#card-20)

## Card 1

**221 · IF POD STATUS = Pending**

<details>
<summary>Show notes</summary>

~~~~text
FIRST COMMAND
     k describe pod

LOOK AT EVENTS

FailedScheduling = resources/taints
PVC Pending = storage issue
nodeSelector mismatch = wrong node labels

MOST COMMON ROOT CAUSES

CPU/memory requests too high
PVC issue
Taints
NodeSelector
~~~~

[Source · page 53](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=53)

</details>


## Card 2

**222 · IF POD STATUS = Error**

<details>
<summary>Show notes</summary>

~~~~text
FIRST COMMAND
     k logs pod --previous

HUGE RULE

Logs FIRST.
Not YAML.

COMMON ROOT CAUSES

bad command
missing env var
app crash
~~~~

[Source · page 53](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=53)

</details>


## Card 3

**223 · IF POD STATUS = CrashLoopBackOff**

<details>
<summary>Show notes</summary>

~~~~text
REFLEX
     k logs pod --previous

THEN
     k describe pod

COMMON ROOT CAUSES

startup failure
bad probes
OOMKilled
~~~~

[Source · page 53](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=53)

</details>


## Card 4

**224 · IF POD STATUS = Running BUT APP FAILS**

<details>
<summary>Show notes</summary>

~~~~text
LOOK AT

READY

HUGE RULE

Running ≠ receiving traffic

CHECK
       k describe pod

MOST COMMON ROOT CAUSE

Readiness probe
~~~~

[Source · page 53](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=53)

</details>


## Card 5

**225 · IF SERVICE EXISTS BUT APP FAILS**

<details>
<summary>Show notes</summary>

~~~~text
FIRST COMMAND
       k get endpoints

HUGE RULE

Endpoints are the truth.

IF EMPTY

selector mismatch
Pods not Ready
namespace issue
~~~~

[Source · page 54](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=54)

</details>


## Card 6

**226 · IF CONNECTION REFUSED**

<details>
<summary>Show notes</summary>

~~~~text
INSTANT REFLEX
       targetPort mismatch

CHECK
       k describe svc

       k describe pod

HUGE TRAP

Service:
       targetPort: 8080

Pod:
       containerPort: 80
~~~~

[Source · page 54](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=54)

</details>


## Card 7

**227 · IF DNS FAILS**

<details>
<summary>Show notes</summary>

~~~~text
TEST
       nslookup kubernetes.default

COMMON ROOT CAUSES

DNS blocked by NetworkPolicy
wrong namespace
typo
~~~~

[Source · page 54](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=54)

</details>


## Card 8

**228 · IF NETWORKPOLICY FAILS**

<details>
<summary>Show notes</summary>

~~~~text
FASTEST DEBUG FLOW
       k describe netpol

      k get pods --show-labels

      nslookup kubernetes.default

BIGGEST HIDDEN ISSUE

DNS blocked.
~~~~

[Source · page 54](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=54)

</details>


## Card 9

**229 · IF RBAC FAILS**

<details>
<summary>Show notes</summary>

~~~~text
NEVER GUESS

VERIFY.

USE
      kubectl auth can-i

EXAMPLE
      kubectl auth can-i get pods \

--as system:serviceaccount:dev:app

MOST COMMON ROOT CAUSES

wrong namespace
wrong binding
wrong SA
~~~~

[Source · page 55](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=55)

</details>


## Card 10

**230 · IF SECRET FAILS**

<details>
<summary>Show notes</summary>

~~~~text
CHECK SECRET
      k get secret -o yaml

VERIFY INSIDE POD
      k exec pod -- env

or:
      k exec pod -- cat /mount/file

BIGGEST TRAP

Wrong key.
~~~~

[Source · page 55](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=55)

</details>


## Card 11

**231 · IF CONFIGMAP FAILS**

<details>
<summary>Show notes</summary>

~~~~text
HUGE TRAPS

wrong key
env vs envFrom
wrong mountPath

VERIFY
      k exec pod -- env
~~~~

[Source · page 55](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=55)

</details>


## Card 12

**232 · IF PVC STUCK PENDING**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k describe pvc

MOST COMMON ROOT CAUSES

no StorageClass
wrong accessMode

no matching PV

HUGE RULE

Pod waits for PVC.
~~~~

[Source · page 55](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=55)

</details>


## Card 13

**233 · IF MULTI-CONTAINER POD FAILS**

<details>
<summary>Show notes</summary>

~~~~text
HUGE TRAP

Wrong container logs.

CHECK CONTAINERS
     k describe pod

CORRECT DEBUG
     k logs pod -c container
~~~~

[Source · page 56](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=56)

</details>


## Card 14

**234 · IF INITCONTAINER STUCK**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOM

Init:0/1

HUGE RULE

Main app NEVER starts.

CHECK
     k describe pod
~~~~

[Source · page 56](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=56)

</details>


## Card 15

**235 · IF CRONJOB FAILS**

<details>
<summary>Show notes</summary>

~~~~text
HUGE TIME SAVER

DO NOT WAIT FOR SCHEDULE.

TEST DIRECTLY
     kubectl create job --from=cronjob/name test
~~~~

[Source · page 56](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=56)

</details>


## Card 16

**236 · IF HPA DOESN’T SCALE**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST ROOT CAUSE

Missing CPU requests.

CHECK
     k top pods

HUGE RULE

HPA depends on metrics.
~~~~

[Source · page 56](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=56)

</details>


## Card 17

**237 · IF INGRESS RETURNS 404**

<details>
<summary>Show notes</summary>

~~~~text
MOST COMMON ROOT CAUSE

Wrong host/path.

TEST
     curl -H "Host: example.com"

HUGE TRAP

Missing Host header.
~~~~

[Source · page 56](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=56)

</details>


## Card 18

**238 · IF INGRESS RETURNS 502/503**

<details>
<summary>Show notes</summary>

~~~~text
INSTANT REFLEX

Backend service issue.

CHECK
     k get endpoints

HUGE LESSON

Ingress usually not the real problem.
~~~~

[Source · page 56](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=56)

</details>


## Card 19

**239 · IF YAML KEEPS FAILING**

<details>
<summary>Show notes</summary>

~~~~text
NEVER START EMPTY

GENERATE FIRST
     k run nginx --image=nginx \

--dry-run=client -o yaml

HUGE BENEFITS

Avoid:
apiVersion mistakes
indentation mistakes
schema mistakes
~~~~

[Source · page 57](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=57)

</details>


## Card 20

**240 · THE BIGGEST EXAM ADVANTAGE**

<details>
<summary>Show notes</summary>

~~~~text
Candidates who pass fast do ONE thing differently:

They recognize:

repeated Kubernetes failure patterns

almost instantly.

EXAMPLES

CrashLoopBackOff = logs --previous
No endpoints = selector mismatch
Pending = PVC/resources
Running not Ready = readiness
     Connection refused = targetPort

Forbidden = RBAC/quota
Ingress 404 = wrong host/path
Service unreachable = endpoints

That recognition speed creates:

speed
confidence
high score
~~~~

[Source · page 57](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=57)

</details>
