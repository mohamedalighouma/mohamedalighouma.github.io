[← Study index](README.md) · [All cards](patterns.md)

# Probes and recovery

- [141 · THE “PROBE BROKEN” REFLEX](#card-1)
- [142 · THE “PVC BROKEN” REFLEX](#card-2)
- [143 · THE “CONFIGMAP BROKEN” REFLEX](#card-3)
- [144 · THE “SECRET BROKEN” REFLEX](#card-4)
- [145 · THE “INGRESS BROKEN” REFLEX](#card-5)
- [146 · THE “NETWORKPOLICY BROKEN” REFLEX](#card-6)
- [147 · THE “WRONG NAMESPACE” REFLEX](#card-7)
- [148 · THE “RESOURCE ISSUE” REFLEX](#card-8)
- [149 · THE “INITCONTAINER STUCK” REFLEX](#card-9)
- [150 · THE “EMPTYDIR” REFLEX](#card-10)
- [151 · THE “SERVICEACCOUNT” REFLEX](#card-11)
- [152 · THE “HELM ISSUE” REFLEX](#card-12)
- [153 · THE “CRONJOB ISSUE” REFLEX](#card-13)
- [154 · THE “LABELS ARE EVERYTHING” RULE](#card-14)
- [155 · THE BIGGEST YAML TIME SAVER](#card-15)
- [156 · THE BIGGEST CKAD EXAM SECRET](#card-16)
- [157 · “FIX THE BROKEN SERVICE”](#card-17)
- [158 · “FIX THE CRASHING POD”](#card-18)
- [159 · “CONFIGURE A READINESS PROBE”](#card-19)
- [160 · “FIX THE NETWORKPOLICY”](#card-20)

## Card 1

**141 · THE “PROBE BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
     k describe pod

LOOK FOR

Readiness probe failed
Liveness probe failed

HUGE RULE
     readiness = traffic

     liveness = restart

     startup = startup protection
~~~~

[Source · page 38](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=38)

</details>


## Card 2

**142 · THE “PVC BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
ALWAYS
     k get pvc

IF

Pending

then Pod probably also Pending.
~~~~

[Source · page 38](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=38)

</details>


## Card 3

**143 · THE “CONFIGMAP BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
CHECK ENV
     k exec pod -- env

CHECK FILES
     k exec pod -- ls /path

HUGE TRAP

      env:

vs
      envFrom:
~~~~

[Source · page 38](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=38)

</details>


## Card 4

**144 · THE “SECRET BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
CHECK SECRET
      k get secret -o yaml

VERIFY
      k exec pod -- env

or:
      k exec pod -- cat /mount/file
~~~~

[Source · page 39](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=39)

</details>


## Card 5

**145 · THE “INGRESS BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
STEP 1
      k describe ingress

STEP 2
      k get svc

STEP 3
      k get endpoints

HUGE LESSON

Most Ingress failures are actually:

Service failures
~~~~

[Source · page 39](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=39)

</details>


## Card 6

**146 · THE “NETWORKPOLICY BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
STEP 1
      k describe netpol

STEP 2
      k get pods --show-labels

STEP 3
      nslookup kubernetes.default

BIGGEST HIDDEN ISSUE

DNS blocked.
~~~~

[Source · page 39](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=39)

</details>


## Card 7

**147 · THE “WRONG NAMESPACE” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
ALWAYS CHECK
      kubectl config view --minify

HUGE EXAM KILLER

Working in wrong namespace/context.
~~~~

[Source · page 39](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=39)

</details>


## Card 8

**148 · THE “RESOURCE ISSUE” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
CHECK

        k describe pod

LOOK FOR

Insufficient cpu
Insufficient memory
OOMKilled

HUGE RULE

Pending = requests too high
OOMKilled = limit too low
~~~~

[Source · page 39](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=39)

</details>


## Card 9

**149 · THE “INITCONTAINER STUCK” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
        k describe pod

LOOK FOR

Init:

HUGE RULE

Main container waits for init success.
~~~~

[Source · page 40](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=40)

</details>


## Card 10

**150 · THE “EMPTYDIR” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
RULE

EmptyDir dies with Pod

HUGE EXAM TRAP

Expecting persistence.
~~~~

[Source · page 40](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=40)

</details>


## Card 11

**151 · THE “SERVICEACCOUNT” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
        k describe pod

LOOK FOR

Service Account:

HUGE TRAP

Wrong namespace ServiceAccount.
~~~~

[Source · page 40](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=40)

</details>


## Card 12

**152 · THE “HELM ISSUE” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
        helm list -A

        helm status release

HUGE TRAP

Wrong namespace.
~~~~

[Source · page 40](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=40)

</details>


## Card 13

**153 · THE “CRONJOB ISSUE” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
NEVER WAIT

TEST IMMEDIATELY
        kubectl create job --from=cronjob/name test
~~~~

[Source · page 40](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=40)

</details>


## Card 14

**154 · THE “LABELS ARE EVERYTHING” RULE**

<details>
<summary>Show notes</summary>

~~~~text
Kubernetes is mostly:

selectors matching labels

CHECK LABELS
      k get pods --show-labels
~~~~

[Source · page 40](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=40)

</details>


## Card 15

**155 · THE BIGGEST YAML TIME SAVER**

<details>
<summary>Show notes</summary>

~~~~text
USE
      kubectl explain

EXAMPLES
      kubectl explain pod.spec.containers

      kubectl explain deployment.spec.strategy

      kubectl explain pod.spec.volumes

MUCH FASTER THAN SEARCHING DOCS
~~~~

[Source · page 41](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=41)

</details>


## Card 16

**156 · THE BIGGEST CKAD EXAM SECRET**

<details>
<summary>Show notes</summary>

~~~~text
The exam rewards:

pattern recognition speed

NOT memorizing theory.

FASTEST CANDIDATE REFLEXES

CrashLoopBackOff = logs --previous
Empty endpoints = selector mismatch
Forbidden = RBAC/quota
Running not Ready = readiness probe
Pending = PVC/resources
Connection refused = targetPort mismatch
Ingress 404 = wrong host/path
NetworkPolicy fail = DNS blocked
~~~~

[Source · page 41](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=41)

</details>


## Card 17

**157 · “FIX THE BROKEN SERVICE”**

<details>
<summary>Show notes</summary>

~~~~text
FASTEST DEBUG FLOW
      k get svc

      k get endpoints

      k describe svc

      k get pods --show-labels

HUGE LESSON

Endpoints tell the truth
~~~~

[Source · page 42](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=42)

</details>


## Card 18

**158 · “FIX THE CRASHING POD”**

<details>
<summary>Show notes</summary>

~~~~text
FASTEST COMMAND
      k logs pod --previous

MOST COMMON ROOT CAUSES

Wrong command
Missing env var
Probe failure
      OOMKilled

HUGE EXAM TRAP

Logs solve faster than reading YAML.
~~~~

[Source · page 42](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=42)

</details>


## Card 19

**159 · “CONFIGURE A READINESS PROBE”**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

Readiness controls:
      traffic

DEBUG
      k describe pod

LOOK FOR

Readiness probe failed
~~~~

[Source · page 42](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=42)

</details>


## Card 20

**160 · “FIX THE NETWORKPOLICY”**

<details>
<summary>Show notes</summary>

~~~~text
REALITY

Usually only:

selector mismatch

or:

DNS blocked

DEBUG FLOW
      k describe netpol

      k get pods --show-labels

      k exec pod -- nslookup kubernetes.default

HUGE TRAP

DNS needs port 53.
~~~~

[Source · page 42](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=42)

</details>
