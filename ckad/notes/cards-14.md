[← Study index](README.md) · [All cards](patterns.md)

# Pod creation

- [261 · “CREATE A POD FAST”](#card-1)
- [262 · “FIX A SERVICE”](#card-2)
- [263 · “FIX A CRASHING POD”](#card-3)
- [264 · “CREATE A CONFIGMAP”](#card-4)
- [265 · “CREATE A SECRET”](#card-5)
- [266 · “MOUNT SECRET/CONFIGMAP”](#card-6)
- [267 · “CREATE READINESS PROBE”](#card-7)
- [268 · “CREATE LIVENESS PROBE”](#card-8)
- [269 · “CREATE NETWORKPOLICY”](#card-9)
- [270 · “CREATE RBAC”](#card-10)
- [271 · “CREATE PVC”](#card-11)
- [272 · “CREATE MULTI-CONTAINER POD”](#card-12)
- [273 · “CREATE INITCONTAINER”](#card-13)
- [274 · “CREATE CRONJOB”](#card-14)
- [275 · “FIX INGRESS”](#card-15)
- [276 · “FIX HPA”](#card-16)
- [277 · “FIX RESOURCE ISSUES”](#card-17)
- [278 · “FIX FORBIDDEN”](#card-18)
- [279 · THE BIGGEST TIME SAVER IN CKAD](#card-19)
- [280 · THE REAL CKAD ADVANTAGE](#card-20)

## Card 1

**261 · “CREATE A POD FAST”**

<details>
<summary>Show notes</summary>

~~~~text
FASTEST METHOD
    k run nginx --image=nginx

GENERATE YAML
    k run nginx --image=nginx --dry-run=client -o yaml

HUGE EXAM SECRET

generate → edit → apply
~~~~

[Source · page 63](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=63)

</details>


## Card 2

**262 · “FIX A SERVICE”**

<details>
<summary>Show notes</summary>

~~~~text
FASTEST DEBUG FLOW
    k get svc

    k get endpoints

    k get pods --show-labels

MOST COMMON ROOT CAUSES

selector mismatch
wrong targetPort
Pods not Ready

HUGE RULE

No endpoints = broken routing
~~~~

[Source · page 63](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=63)

</details>


## Card 3

**263 · “FIX A CRASHING POD”**

<details>
<summary>Show notes</summary>

~~~~text
FIRST COMMAND
    k logs pod --previous

HUGE MISTAKE

Reading YAML before logs.

COMMON ROOT CAUSES

bad command
missing env vars
bad probes
OOMKilled
~~~~

[Source · page 63](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=63)

</details>


## Card 4

**264 · “CREATE A CONFIGMAP”**

<details>
<summary>Show notes</summary>

~~~~text
FASTEST COMMAND
    kubectl create configmap app --from-literal=key=value

VERIFY
    k get cm app -o yaml

HUGE TRAPS

wrong key
env vs envFrom
~~~~

[Source · page 63](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=63)

</details>


## Card 5

**265 · “CREATE A SECRET”**

<details>
<summary>Show notes</summary>

~~~~text
FASTEST COMMAND
     kubectl create secret generic db-secret --from-literal=password=pass123

VERIFY
     k get secret db-secret -o yaml

HUGE TRAP

Base64 confusion.

REMEMBER

base64 encoded

NOT encrypted.
~~~~

[Source · page 64](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=64)

</details>


## Card 6

**266 · “MOUNT SECRET/CONFIGMAP”**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TRAP

Wrong volume name.

CHECK
     k describe pod

HUGE RULE

volumes.name

must match:

volumeMounts.name

EXACTLY.
~~~~

[Source · page 64](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=64)

</details>


## Card 7

**267 · “CREATE READINESS PROBE”**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

Readiness controls:

traffic

COMMON EXAM TRAPS

wrong path
wrong port
delay too small

DEBUG
     k describe pod
~~~~

[Source · page 64](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=64)

</details>


## Card 8

**268 · “CREATE LIVENESS PROBE”**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

Liveness controls:

restart

HUGE TRAP

Aggressive liveness kills healthy slow apps.

FIX
      initialDelaySeconds

or:
      startupProbe
~~~~

[Source · page 64](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=64)

</details>


## Card 9

**269 · “CREATE NETWORKPOLICY”**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST HIDDEN TRAP

DNS blocked.

TEST
      nslookup kubernetes.default

HUGE RULE

Policies can affect BOTH:

Ingress
Egress
~~~~

[Source · page 65](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=65)

</details>


## Card 10

**270 · “CREATE RBAC”**

<details>
<summary>Show notes</summary>

~~~~text
GOLDEN COMMAND
      kubectl auth can-i

HUGE RULE

Never “assume” permissions work.

VERIFY them.

EXAMPLE
      kubectl auth can-i get pods --as system:serviceaccount:dev:app
~~~~

[Source · page 65](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=65)

</details>


## Card 11

**271 · “CREATE PVC”**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

Pod waits for PVC.

CHECK
      k get pvc

BIGGEST ISSUE

Pending

MOST COMMON ROOT CAUSES

no StorageClass
no matching PV
wrong accessMode
~~~~

[Source · page 65](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=65)

</details>


## Card 12

**272 · “CREATE MULTI-CONTAINER POD”**

<details>
<summary>Show notes</summary>

~~~~text
HUGE TRAPS

wrong logs container
shared volume missing
wrong mountPath

DEBUG
      k logs pod -c container
~~~~

[Source · page 65](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=65)

</details>


## Card 13

**273 · “CREATE INITCONTAINER”**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

InitContainer must succeed BEFORE app starts.

SYMPTOM

Init:0/1

DEBUG
       k describe pod
~~~~

[Source · page 66](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=66)

</details>


## Card 14

**274 · “CREATE CRONJOB”**

<details>
<summary>Show notes</summary>

~~~~text
HUGE TIME SAVER

DO NOT WAIT FOR SCHEDULE.

TEST IMMEDIATELY
       kubectl create job --from=cronjob/name test
~~~~

[Source · page 66](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=66)

</details>


## Card 15

**275 · “FIX INGRESS”**

<details>
<summary>Show notes</summary>

~~~~text
MOST COMMON ROOT CAUSES

wrong host/path
backend service issue
typo

DEBUG FLOW
       k describe ingress

       k get svc

       k get endpoints
~~~~

[Source · page 66](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=66)

</details>


## Card 16

**276 · “FIX HPA”**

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

[Source · page 66](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=66)

</details>


## Card 17

**277 · “FIX RESOURCE ISSUES”**

<details>
<summary>Show notes</summary>

~~~~text
HUGE PATTERNS

Pending → requests too high
OOMKilled → limits too low

CHECK
       k describe pod
~~~~

[Source · page 66](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=66)

</details>


## Card 18

**278 · “FIX FORBIDDEN”**

<details>
<summary>Show notes</summary>

~~~~text
THINK

RBAC
ResourceQuota

PodSecurity

CHECK
    kubectl auth can-i

    k describe quota
~~~~

[Source · page 66](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=66)

</details>


## Card 19

**279 · THE BIGGEST TIME SAVER IN CKAD**

<details>
<summary>Show notes</summary>

~~~~text
STOP debugging randomly.

USE SAME FLOW EVERY TIME
    k get pods

    k describe pod

    k logs

    k logs --previous

    k get svc

    k get endpoints
~~~~

[Source · page 67](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=67)

</details>


## Card 20

**280 · THE REAL CKAD ADVANTAGE**

<details>
<summary>Show notes</summary>

~~~~text
Passing candidates do NOT necessarily know more Kubernetes.

They simply:

recognize common failure patterns faster

That speed creates:

less panic
less fatigue
more points
~~~~

[Source · page 67](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=67)

</details>
