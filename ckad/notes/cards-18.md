[← Study index](README.md) · [All cards](patterns.md)

# Pending Pods

- [341 · POD = Pending](#card-1)
- [342 · POD = CrashLoopBackOff](#card-2)
- [343 · POD = Running BUT SERVICE FAILS](#card-3)
- [344 · SERVICE EXISTS BUT NO TRAFFIC](#card-4)
- [345 · CONNECTION REFUSED](#card-5)
- [346 · TIMEOUT](#card-6)
- [347 · FORBIDDEN](#card-7)
- [348 · IMAGEPULLBACKOFF](#card-8)
- [349 · OOMKILLED](#card-9)
- [350 · PROBE FAILED](#card-10)
- [351 · NO ENDPOINTS](#card-11)
- [352 · DNS FAILS](#card-12)
- [353 · PVC = Pending](#card-13)
- [354 · INIT:0/1](#card-14)
- [355 · INGRESS = 404](#card-15)
- [356 · INGRESS = 502/503](#card-16)
- [357 · NETWORKPOLICY NOT WORKING](#card-17)
- [358 · HPA NOT SCALING](#card-18)
- [359 · MULTI-CONTAINER POD CONFUSION](#card-19)
- [360 · THE BIGGEST CKAD REALIZATION](#card-20)

## Card 1

**341 · POD = Pending**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

scheduler problem
FIRST COMMAND
   k describe pod

LOOK FOR

FailedScheduling
unbound PVC
taints

HUGE RULE

Pending usually NOT app problem.
~~~~

[Source · page 82](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=82)

</details>


## Card 2

**342 · POD = CrashLoopBackOff**

<details>
<summary>Show notes</summary>

~~~~text
Instant reflex:
   k logs pod --previous

HUGE LESSON

Do NOT inspect YAML first.

MOST COMMON ROOT CAUSES

bad startup command
missing env vars
probe failure
~~~~

[Source · page 82](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=82)

</details>


## Card 3

**343 · POD = Running BUT SERVICE FAILS**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

readiness or endpoints
CHECK
   k get pods

   k get endpoints

HUGE RULE

Running does NOT mean traffic works.
~~~~

[Source · page 82](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=82)

</details>


## Card 4

**344 · SERVICE EXISTS BUT NO TRAFFIC**

<details>
<summary>Show notes</summary>

~~~~text
Instant reflex:
   k get endpoints

HUGE LESSON

Endpoints are the truth.

IF EMPTY

selector mismatch
Pods not Ready
~~~~

[Source · page 82](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=82)

</details>


## Card 5

**345 · CONNECTION REFUSED**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

targetPort mismatch
CHECK
   k describe svc

   k describe pod

HUGE TRAP

Service port ≠ container port.
~~~~

[Source · page 83](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=83)

</details>


## Card 6

**346 · TIMEOUT**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

NetworkPolicy or connectivity
TEST
   wget

   nslookup

HUGE DIFFERENCE

timeout → connectivity
refused → app/port
DNS fail → resolution
~~~~

[Source · page 83](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=83)

</details>


## Card 7

**347 · FORBIDDEN**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

RBAC
ResourceQuota
PodSecurity

CHECK
   kubectl auth can-i

   k describe quota
~~~~

[Source · page 83](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=83)

</details>


## Card 8

**348 · IMAGEPULLBACKOFF**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

image typo or auth
CHECK
   k describe pod

LOOK FOR

ErrImagePull

MOST COMMON ROOT CAUSES

typo
wrong tag

private registry auth
~~~~

[Source · page 83](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=83)

</details>


## Card 9

**349 · OOMKILLED**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

memory limit too low
FIX
   limits.memory

HUGE RULE

OOMKilled almost always:

resource issue
~~~~

[Source · page 84](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=84)

</details>


## Card 10

**350 · PROBE FAILED**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

wrong path/port/timing
CHECK
   k describe pod

MOST COMMON ROOT CAUSES

wrong path
wrong port
startup too slow
~~~~

[Source · page 84](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=84)

</details>


## Card 11

**351 · NO ENDPOINTS**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

labels/selectors
CHECK
   k get pods --show-labels

   k describe svc

HUGE RULE

Selectors must match EXACTLY.
~~~~

[Source · page 84](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=84)

</details>


## Card 12

**352 · DNS FAILS**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

NetworkPolicy or CoreDNS

TEST
   nslookup kubernetes.default

HUGE TRAP

Blocking DNS egress.
~~~~

[Source · page 84](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=84)

</details>


## Card 13

**353 · PVC = Pending**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

storage provisioning issue
CHECK
   k describe pvc

MOST COMMON ROOT CAUSES

no StorageClass
no PV
wrong accessMode
~~~~

[Source · page 84](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=84)

</details>


## Card 14

**354 · INIT:0/1**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

InitContainer failing

HUGE RULE

Main app NEVER starts until init succeeds.

CHECK
   k describe pod
~~~~

[Source · page 85](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=85)

</details>


## Card 15

**355 · INGRESS = 404**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

host/path mismatch
TEST
   curl -H "Host: app.example.com"

HUGE TRAP

Testing without Host header.
~~~~

[Source · page 85](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=85)

</details>


## Card 16

**356 · INGRESS = 502/503**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

backend Service issue
CHECK
   k get endpoints

HUGE LESSON

Ingress often NOT the real problem.
~~~~

[Source · page 85](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=85)

</details>


## Card 17

**357 · NETWORKPOLICY NOT WORKING**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

labels or DNS

CHECK
   k describe netpol

   k get pods --show-labels

HUGE TRAP

Policy selector matches nothing.
~~~~

[Source · page 85](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=85)

</details>


## Card 18

**358 · HPA NOT SCALING**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

missing metrics or CPU requests
CHECK
   k top pods

HUGE RULE

HPA depends on metrics-server + requests.
~~~~

[Source · page 85](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=85)

</details>


## Card 19

**359 · MULTI-CONTAINER POD CONFUSION**

<details>
<summary>Show notes</summary>

~~~~text
Instant thought:

wrong container logs

FIX
   k logs pod -c container
~~~~

[Source · page 86](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=86)

</details>


## Card 20

**360 · THE BIGGEST CKAD REALIZATION**

<details>
<summary>Show notes</summary>

~~~~text
The exam repeats:

same debugging patterns endlessly

Elite candidates develop:

automatic reflex diagnosis
instead of:

slow analytical debugging

That reflex speed creates:

less panic
less fatigue
higher score
~~~~

[Source · page 86](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=86)

</details>
