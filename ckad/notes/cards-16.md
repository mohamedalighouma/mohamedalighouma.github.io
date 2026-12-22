[← Study index](README.md) · [All cards](patterns.md)

# Common mistakes

- [301 · WRONG NAMESPACE](#card-1)
- [302 · LABEL TYPO](#card-2)
- [303 · WRONG targetPort](#card-3)
- [304 · WRONG CONTAINER NAME](#card-4)
- [305 · WRONG CONFIGMAP/SECRET KEY](#card-5)
- [306 · WRONG PATH IN PROBE](#card-6)
- [307 · WRONG PORT IN PROBE](#card-7)
- [308 · FORGETTING --previous](#card-8)
- [309 · WRONG VOLUME NAME](#card-9)
- [310 · WRONG MOUNT PATH](#card-10)
- [311 · WRONG RBAC SUBJECT](#card-11)
- [312 · FORGETTING RESOURCE REQUESTS](#card-12)
- [313 · MISSING DNS IN NETWORKPOLICY](#card-13)
- [314 · WRONG INGRESS HOST](#card-14)
- [315 · WRONG IMAGE TAG](#card-15)
- [316 · FORGETTING READINESS](#card-16)
- [317 · WRONG SELECTOR IN DEPLOYMENT](#card-17)
- [318 · FORGETTING initialDelaySeconds](#card-18)
- [319 · WAITING TOO LONG TO DEBUG](#card-19)
- [320 · THE BIGGEST CKAD TRUTH](#card-20)

## Card 1

**301 · WRONG NAMESPACE**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST point killers.

SYMPTOM
Everything looks correct

but grading fails.
ALWAYS CHECK
   kubectl config current-context

and:
   k get pods -A

HUGE RULE
Correct YAML in wrong namespace:

still = zero points
~~~~

[Source · page 72](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=72)

</details>


## Card 2

**302 · LABEL TYPO**

<details>
<summary>Show notes</summary>

~~~~text
Very common.
EXAMPLE
Pod label:
app: nginx

Service selector:

app: ngnix

RESULT

No endpoints
ALWAYS VERIFY
   k get pods --show-labels

   k get endpoints
~~~~

[Source · page 72](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=72)

</details>


## Card 3

**303 · WRONG targetPort**

<details>
<summary>Show notes</summary>

~~~~text
One of the MOST repeated traps.

EXAMPLE
Service:

targetPort: 8080

Pod:
containerPort: 80

RESULT

Connection refused
VERIFY
      k describe svc

      k describe pod
~~~~

[Source · page 72](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=72)

</details>


## Card 4

**304 · WRONG CONTAINER NAME**

<details>
<summary>Show notes</summary>

~~~~text
Huge multi-container trap.

SYMPTOM

Logs empty
or:

wrong container debug
FIX
      k logs pod -c container

ALWAYS CHECK
      k describe pod
~~~~

[Source · page 73](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=73)

</details>


## Card 5

**305 · WRONG CONFIGMAP/SECRET KEY**

<details>
<summary>Show notes</summary>

~~~~text
Very common.
EXAMPLE
Secret contains:

password
Pod expects:
passwd
RESULT
Missing env var.

VERIFY
      k get secret -o yaml

      k exec pod -- env
~~~~

[Source · page 73](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=73)

</details>


## Card 6

**306 · WRONG PATH IN PROBE**

<details>
<summary>Show notes</summary>

~~~~text
EXTREMELY common.

EXAMPLE

Probe:
path: /health

App exposes:
/healthz

RESULT

Readiness/Liveness failure.
CHECK
      k describe pod

LOOK FOR

Probe failed
~~~~

[Source · page 73](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=73)

</details>


## Card 7

**307 · WRONG PORT IN PROBE**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

EXAMPLE

App:
containerPort: 8080

Probe:
port: 80

RESULT

Probe fails forever.
~~~~

[Source · page 73](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=73)

</details>


## Card 8

**308 · FORGETTING --previous**

<details>
<summary>Show notes</summary>

~~~~text
Huge exam mistake.

WRONG
   k logs pod

RIGHT
   k logs pod --previous

when restarts exist.

HUGE LESSON
Current container may already be fresh.
~~~~

[Source · page 74](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=74)

</details>


## Card 9

**309 · WRONG VOLUME NAME**

<details>
<summary>Show notes</summary>

~~~~text
Very common.
HUGE RULE
volumes.name
must EXACTLY match:

volumeMounts.name
RESULT
Mount failure.
CHECK
   k describe pod
~~~~

[Source · page 74](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=74)

</details>


## Card 10

**310 · WRONG MOUNT PATH**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

EXAMPLE
App expects:

/etc/config

You mounted:
/config

RESULT
App cannot find files.
~~~~

[Source · page 74](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=74)

</details>


## Card 11

**311 · WRONG RBAC SUBJECT**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

EXAMPLE
Binding references wrong ServiceAccount.

RESULT

Forbidden
VERIFY
   kubectl auth can-i
~~~~

[Source · page 74](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=74)

</details>


## Card 12

**312 · FORGETTING RESOURCE REQUESTS**

<details>
<summary>Show notes</summary>

~~~~text
Huge HPA trap.

HUGE RULE

HPA depends on:
CPU requests

WITHOUT REQUESTS
Scaling behaves incorrectly.
~~~~

[Source · page 75](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=75)

</details>


## Card 13

**313 · MISSING DNS IN NETWORKPOLICY**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST hidden issues.

SYMPTOM
Everything “looks broken.”

REAL ISSUE
DNS blocked.
TEST
   nslookup kubernetes.default
~~~~

[Source · page 75](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=75)

</details>


## Card 14

**314 · WRONG INGRESS HOST**

<details>
<summary>Show notes</summary>

~~~~text
Very common.
HUGE TRAP

Testing without Host header.
CORRECT TEST
   curl -H "Host: app.example.com"
~~~~

[Source · page 75](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=75)

</details>


## Card 15

**315 · WRONG IMAGE TAG**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

EXAMPLE
nginx:lates

instead of:
nginx:latest

RESULT

ImagePullBackOff
CHECK
   k describe pod
~~~~

[Source · page 75](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=75)

</details>


## Card 16

**316 · FORGETTING READINESS**

<details>
<summary>Show notes</summary>

~~~~text
Huge exam pattern.
RESULT

Pod:
Running

but Service fails.

WHY?

Pod not Ready.

CHECK
      k get pods
~~~~

[Source · page 75](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=75)

</details>


## Card 17

**317 · WRONG SELECTOR IN DEPLOYMENT**

<details>
<summary>Show notes</summary>

~~~~text
Common.

RESULT
Deployment cannot manage Pods correctly.

HUGE RULE
Deployment selector MUST match template labels.

VERIFY
      k get deploy -o yaml
~~~~

[Source · page 76](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=76)

</details>


## Card 18

**318 · FORGETTING initialDelaySeconds**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

RESULT
Liveness kills app during startup.
FIX

initialDelaySeconds
or:
startupProbe
~~~~

[Source · page 76](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=76)

</details>


## Card 19

**319 · WAITING TOO LONG TO DEBUG**

<details>
<summary>Show notes</summary>

~~~~text
Massive time killer.
BAD STRATEGY
staring at YAML
BETTER STRATEGY
Immediate:

describe
logs
events
endpoints
~~~~

[Source · page 76](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=76)

</details>


## Card 20

**320 · THE BIGGEST CKAD TRUTH**

<details>
<summary>Show notes</summary>

~~~~text
Most exam failures come from:

small mismatches
NOT advanced Kubernetes complexity.

The strongest candidates build:

automatic mismatch detection
That creates:

speed
accuracy
confidence
~~~~

[Source · page 76](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=76)

</details>
