[← Study index](README.md) · [All cards](patterns.md)

# Namespace mistakes

- [181 · WRONG NAMESPACE](#card-1)
- [182 · READINESS PROBE WRONG PATH](#card-2)
- [183 · LIVENESS PROBE TOO AGGRESSIVE](#card-3)
- [184 · FORGETTING “--previous”](#card-4)
- [185 · POD RUNNING BUT NOT READY](#card-5)
- [186 · NETWORKPOLICY SELECTOR MATCHES NOTHING](#card-6)
- [187 · DNS BLOCKED BY NETWORKPOLICY](#card-7)
- [188 · PVC EXISTS BUT POD STILL PENDING](#card-8)
- [189 · EMPTYDIR EXPECTED TO PERSIST](#card-9)
- [190 · WRONG RoleBinding NAMESPACE](#card-10)
- [191 · MISSING imagePullSecrets](#card-11)
- [192 · HPA DOESN’T SCALE](#card-12)
- [193 · WRONG SERVICE TYPE](#card-13)
- [194 · INGRESS 404](#card-14)
- [195 · YAML INDENTATION DESTROYS EVERYTHING](#card-15)
- [196 · EVENTS SECTION = GOLD](#card-16)
- [197 · THE BIGGEST CKAD TIME SAVER](#card-17)
- [198 · THE UNIVERSAL CKAD DEBUGGING FLOW](#card-18)
- [199 · THE REAL EXAM DIFFERENCE](#card-19)
- [200 · THE FINAL BIG LESSON](#card-20)

## Card 1

**181 · WRONG NAMESPACE**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE

Secret created:

default

Pod runs in:

production

RESULT

secret not found

FAST CHECK
       k get secret -A
~~~~

[Source · page 48](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=48)

</details>


## Card 2

**182 · READINESS PROBE WRONG PATH**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE

Probe:

path: /health

App:

/healthz

RESULT

0/1 Ready forever

CHECK
       k describe pod
~~~~

[Source · page 48](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=48)

</details>


## Card 3

**183 · LIVENESS PROBE TOO AGGRESSIVE**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE

initialDelaySeconds: 0

Slow app startup.

RESULT

Infinite restarts.

FIX

initialDelaySeconds

or:

startupProbe
~~~~

[Source · page 48](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=48)

</details>


## Card 4

**184 · FORGETTING “--previous”**

<details>
<summary>Show notes</summary>

~~~~text
WRONG
      k logs pod

RIGHT
      k logs pod --previous

HUGE RULE

CrashLoopBackOff debugging starts with:
      previous logs
~~~~

[Source · page 49](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=49)

</details>


## Card 5

**185 · POD RUNNING BUT NOT READY**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

Running ≠ healthy

CHECK
      k get pods

IMPORTANT

Running = process alive
Ready = receives traffic
~~~~

[Source · page 49](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=49)

</details>


## Card 6

**186 · NETWORKPOLICY SELECTOR MATCHES NOTHING**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE

Policy:

podSelector:
matchLabels:
role: db

Pods:

app=database

RESULT

Policy useless.

CHECK
      k get pods --show-labels
~~~~

[Source · page 49](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=49)

</details>


## Card 7

**187 · DNS BLOCKED BY NETWORKPOLICY**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOMS

Service unreachable

BUT:

Service itself healthy

REAL ISSUE

DNS blocked.

TEST
      nslookup kubernetes.default

FIX

port 53 TCP/UDP
~~~~

[Source · page 49](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=49)

</details>


## Card 8

**188 · PVC EXISTS BUT POD STILL PENDING**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k get pvc

      k describe pvc

MOST COMMON CAUSES

PVC Pending
Wrong claimName
Access mode mismatch
~~~~

[Source · page 50](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=50)

</details>


## Card 9

**189 · EMPTYDIR EXPECTED TO PERSIST**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

EmptyDir deleted with Pod

IF YOU NEED PERSISTENCE

PVC
~~~~

[Source · page 50](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=50)

</details>


## Card 10

**190 · WRONG RoleBinding NAMESPACE**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

RoleBinding namespace matters.

CHECK
      k describe rolebinding

VERIFY
      kubectl auth can-i
~~~~

[Source · page 50](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=50)

</details>


## Card 11

**191 · MISSING imagePullSecrets**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOMS

ImagePullBackOff

CHECK
      k describe pod

LOOK FOR

unauthorized

FIX

imagePullSecrets:
~~~~

[Source · page 50](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=50)

</details>


## Card 12

**192 · HPA DOESN’T SCALE**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST REASON

Missing CPU requests.

HUGE RULE

HPA needs metrics.

CHECK
    k top pods
~~~~

[Source · page 50](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=50)

</details>


## Card 13

**193 · WRONG SERVICE TYPE**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE
    ClusterIP = internal

NodePort = external nodeIP
LoadBalancer = cloud external

CLASSIC TRAP

Trying external access on:
    ClusterIP
~~~~

[Source · page 51](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=51)

</details>


## Card 14

**194 · INGRESS 404**

<details>
<summary>Show notes</summary>

~~~~text
Usually:

wrong host/path

TEST
    curl -H "Host: example.com"

HUGE TRAP

Forgetting Host header.
~~~~

[Source · page 51](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=51)

</details>


## Card 15

**195 · YAML INDENTATION DESTROYS EVERYTHING**

<details>
<summary>Show notes</summary>

~~~~text
One missing space:

broken YAML

HUGE RULE

2 spaces
no tabs

BEST LIFE SAVER

Generate YAML first.
~~~~

[Source · page 51](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=51)

</details>


## Card 16

**196 · EVENTS SECTION = GOLD**

<details>
<summary>Show notes</summary>

~~~~text
ALWAYS CHECK
    k describe pod

LOOK AT

Events:

IT OFTEN GIVES EXACT ROOT CAUSE
~~~~

[Source · page 51](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=51)

</details>


## Card 17

**197 · THE BIGGEST CKAD TIME SAVER**

<details>
<summary>Show notes</summary>

~~~~text
DO NOT DEBUG RANDOMLY.

Follow:

same systematic flow every time
~~~~

[Source · page 51](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=51)

</details>


## Card 18

**198 · THE UNIVERSAL CKAD DEBUGGING FLOW**

<details>
<summary>Show notes</summary>

~~~~text
POD
     k get pods

     k describe pod

     k logs

     k logs --previous

SERVICE
     k get svc

     k get endpoints

NETWORK
     nslookup

     wget

RBAC
     kubectl auth can-i
~~~~

[Source · page 52](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=52)

</details>


## Card 19

**199 · THE REAL EXAM DIFFERENCE**

<details>
<summary>Show notes</summary>

~~~~text
The exam is NOT testing:

advanced architecture knowledge

It is mostly testing:

how quickly you recognize Kubernetes failure patterns
~~~~

[Source · page 52](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=52)

</details>


## Card 20

**200 · THE FINAL BIG LESSON**

<details>
<summary>Show notes</summary>

~~~~text
Strong CKAD candidates develop:

debugging instincts

EXAMPLES
     CrashLoopBackOff = logs --previous

No endpoints = selector mismatch
Pending = PVC/resources
Running not Ready = readiness probe
Forbidden = RBAC/quota
Ingress 404 = wrong host/path
Service unreachable = endpoints
NetworkPolicy fail = DNS blocked

That reflex speed creates:

confidence
speed
passing score
~~~~

[Source · page 52](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=52)

</details>
