[← Study index](README.md) · [All cards](patterns.md)

# Inspecting resources

- [281 · `k describe` = THE KING COMMAND](#card-1)
- [282 · `k logs --previous` = THE CRASH SOLVER](#card-2)
- [283 · `k get endpoints` = THE SERVICE TRUTH](#card-3)
- [284 · `kubectl auth can-i` = THE RBAC WEAPON](#card-4)
- [285 · `kubectl explain` = THE YAML LIFE SAVER](#card-5)
- [286 · `k get pods --show-labels`](#card-6)
- [287 · `nslookup` = THE DNS TEST](#card-7)
- [288 · `wget` = THE CONNECTIVITY TEST](#card-8)
- [289 · `k exec` = THE INSIDE VIEW](#card-9)
- [290 · `k get events`](#card-10)
- [291 · `k top`](#card-11)
- [292 · `k rollout status`](#card-12)
- [293 · `k rollout undo`](#card-13)
- [294 · `k get pvc`](#card-14)
- [295 · `k describe pvc`](#card-15)
- [296 · `k get svc`](#card-16)
- [297 · `k get ingress`](#card-17)
- [298 · `k describe quota`](#card-18)
- [299 · THE UNIVERSAL CKAD TOOLKIT](#card-19)
- [300 · THE BIGGEST CKAD REALIZATION](#card-20)

## Card 1

**281 · `k describe` = THE KING COMMAND**

<details>
<summary>Show notes</summary>

~~~~text
The single most valuable command.

WHY?

Because it combines:

status
events
probes
mounts
images
scheduling
restarts

USE CONSTANTLY
   k describe pod

   k describe svc

   k describe deployment

   k describe ingress

HUGE LESSON

Most exam issues become obvious inside:

Events:
~~~~

[Source · page 68](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=68)

</details>


## Card 2

**282 · `k logs --previous` = THE CRASH SOLVER**

<details>
<summary>Show notes</summary>

~~~~text
THE command for:

CrashLoopBackOff
HUGE RULE

If container restarted:
   k logs pod --previous

FIRST.
~~~~

[Source · page 68](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=68)

</details>


## Card 3

**283 · `k get endpoints` = THE SERVICE TRUTH**

<details>
<summary>Show notes</summary>

~~~~text
HUGE RULE

Endpoints reveal real working backends
IF EMPTY

selector mismatch
Pods not Ready

namespace issue

USE CONSTANTLY
   k get endpoints
~~~~

[Source · page 68](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=68)

</details>


## Card 4

**284 · `kubectl auth can-i` = THE RBAC WEAPON**

<details>
<summary>Show notes</summary>

~~~~text
Never guess RBAC.

VERIFY.

EXAMPLE
   kubectl auth can-i list pods --as system:serviceaccount:dev:app
~~~~

[Source · page 69](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=69)

</details>


## Card 5

**285 · `kubectl explain` = THE YAML LIFE SAVER**

<details>
<summary>Show notes</summary>

~~~~text
Do NOT memorize every field.

USE:
   kubectl explain

EXAMPLES
   kubectl explain pod.spec.containers

   kubectl explain pod.spec.volumes

   kubectl explain deployment.spec.strategy
~~~~

[Source · page 69](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=69)

</details>


## Card 6

**286 · `k get pods --show-labels`**

<details>
<summary>Show notes</summary>

~~~~text
Kubernetes routing depends on:

labels

COMMAND
   k get pods --show-labels
~~~~

[Source · page 69](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=69)

</details>


## Card 7

**287 · `nslookup` = THE DNS TEST**

<details>
<summary>Show notes</summary>

~~~~text
TEST
   nslookup kubernetes.default

If DNS fails:

many services appear broken
~~~~

[Source · page 69](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=69)

</details>


## Card 8

**288 · `wget` = THE CONNECTIVITY TEST**

<details>
<summary>Show notes</summary>

~~~~text
TEST SERVICE
   wget -qO- service-name

DNS fail = name resolution issue
timeout = connectivity/policy
refused = targetPort/app
~~~~

[Source · page 69](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=69)

</details>


## Card 9

**289 · `k exec` = THE INSIDE VIEW**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLES
   k exec pod -- env

   k exec pod -- ls /config

   k exec pod -- nslookup service
~~~~

[Source · page 69](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=69)

</details>


## Card 10

**290 · `k get events`**

<details>
<summary>Show notes</summary>

~~~~text
Kubernetes tells you:

exactly what failed
COMMAND
   k get events --sort-by=.metadata.creationTimestamp
~~~~

[Source · page 70](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=70)

</details>


## Card 11

**291 · `k top`**

<details>
<summary>Show notes</summary>

~~~~text
COMMANDS
   k top pods

   k top nodes

high memory = OOM risk
high CPU = scaling issue
~~~~

[Source · page 70](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=70)

</details>


## Card 12

**292 · `k rollout status`**

<details>
<summary>Show notes</summary>

~~~~text
COMMAND
   k rollout status deployment/web

Quick rollout verification.
~~~~

[Source · page 70](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=70)

</details>


## Card 13

**293 · `k rollout undo`**

<details>
<summary>Show notes</summary>

~~~~text
COMMAND
   k rollout undo deployment/web

Bad deployment update during exam.
~~~~

[Source · page 70](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=70)

</details>


## Card 14

**294 · `k get pvc`**

<details>
<summary>Show notes</summary>

~~~~text
If PVC Pending:

Pod probably also Pending

COMMAND
   k get pvc
~~~~

[Source · page 70](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=70)

</details>


## Card 15

**295 · `k describe pvc`**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
   k describe pvc

no storageclass = provisioning issue
no PV available = matching issue
~~~~

[Source · page 70](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=70)

</details>


## Card 16

**296 · `k get svc`**

<details>
<summary>Show notes</summary>

~~~~text
ALWAYS CHECK
   k get svc

TYPE = access mode
PORT = service port
CLUSTER-IP = internal IP
~~~~

[Source · page 70](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=70)

</details>


## Card 17

**297 · `k get ingress`**

<details>
<summary>Show notes</summary>

~~~~text
COMMAND
   k get ingress

Ingress exists but backend broken.

ALWAYS ALSO CHECK
   k get endpoints
~~~~

[Source · page 70](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=70)

</details>


## Card 18

**298 · `k describe quota`**

<details>
<summary>Show notes</summary>

~~~~text
COMMAND
   k describe quota

ResourceQuota silently blocks workloads.
~~~~

[Source · page 71](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=71)

</details>


## Card 19

**299 · THE UNIVERSAL CKAD TOOLKIT**

<details>
<summary>Show notes</summary>

~~~~text
k describe

   k logs --previous

   k get endpoints

   kubectl auth can-i

   kubectl explain

   k exec

   nslookup

   wget

   k get events

These solve MOST exam problems.
~~~~

[Source · page 71](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=71)

</details>


## Card 20

**300 · THE BIGGEST CKAD REALIZATION**

<details>
<summary>Show notes</summary>

~~~~text
The exam is not mainly about:

writing Kubernetes YAML

It is mostly about:

fast troubleshooting under pressure
The strongest candidates develop:

automatic debugging reflexes
That is the real superpower behind:

speed
calmness
high score
~~~~

[Source · page 71](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=71)

</details>
