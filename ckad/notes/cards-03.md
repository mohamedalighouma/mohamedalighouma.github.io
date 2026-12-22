[← Study index](README.md) · [All cards](patterns.md)

# Time management

- [41 · BIGGEST EXAM TIME WASTERS](#card-1)
- [42 · MOST IMPORTANT COMMANDS IN ENTIRE CKAD](#card-2)
- [43 · POD IS RUNNING BUT CONTAINER NOT READY](#card-3)
- [44 · POD KEEPS RESTARTING](#card-4)
- [45 · SERVICE WORKS INSIDE CLUSTER BUT NOT OUTSIDE](#card-5)
- [46 · POD CANNOT RESOLVE SERVICE NAME](#card-6)
- [47 · EMPTYDIR QUESTIONS](#card-7)
- [48 · PVC QUESTIONS](#card-8)
- [49 · MULTI-CONTAINER POD QUESTIONS](#card-9)
- [50 · SIDECAR QUESTIONS](#card-10)
- [51 · INITCONTAINER QUESTIONS](#card-11)
- [52 · CONFIGMAP VOLUME QUESTIONS](#card-12)
- [53 · SECRET ENV QUESTIONS](#card-13)
- [54 · RBAC QUESTIONS](#card-14)
- [55 · RESOURCE REQUESTS/LIMITS QUESTIONS](#card-15)
- [56 · LIMITRANGE QUESTIONS](#card-16)
- [57 · RESOURCEQUOTA QUESTIONS](#card-17)
- [58 · NETWORKPOLICY QUESTIONS](#card-18)
- [59 · INGRESS QUESTIONS](#card-19)
- [60 · THE BIGGEST UNIVERSAL CKAD HACK](#card-20)

## Card 1

**41 · BIGGEST EXAM TIME WASTERS**

<details>
<summary>Show notes</summary>

~~~~text
Writing YAML manually
Forgetting context
Ignoring Events

Not checking endpoints
Debugging randomly
~~~~

[Source · page 11](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=11)

</details>


## Card 2

**42 · MOST IMPORTANT COMMANDS IN ENTIRE CKAD**

<details>
<summary>Show notes</summary>

~~~~text
k describe

    k logs

    k logs --previous

    k get endpoints

    k get events

    kubectl explain

    kubectl auth can-i

If you master these:

You can solve most CKAD debugging questions.
~~~~

[Source · page 12](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=12)

</details>


## Card 3

**43 · POD IS RUNNING BUT CONTAINER NOT READY**

<details>
<summary>Show notes</summary>

~~~~text
Symptoms

STATUS = Running
READY = 0/1

IMPORTANT

Running ≠ Ready

CHECK
       k describe pod

Look for:

Readiness probe failed

FIX
       path:

       port:

       initialDelaySeconds:

HUGE CKAD LESSON

Services ONLY send traffic to:

Ready Pods
~~~~

[Source · page 13](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=13)

</details>


## Card 4

**44 · POD KEEPS RESTARTING**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
       k get pods

Look:

RESTARTS

FIRST COMMAND
       k logs pod --previous

HUGE TRAP

People debug current container instead of previous crashed container.
~~~~

[Source · page 13](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=13)

</details>


## Card 5

**45 · SERVICE WORKS INSIDE CLUSTER BUT NOT OUTSIDE**

<details>
<summary>Show notes</summary>

~~~~text
CHECK

      k get svc

IMPORTANT

ClusterIP = Internal only
NodePort = External access via nodeIP:port
LoadBalancer = Cloud external access

HUGE TRAP

Trying to access ClusterIP from outside cluster.
~~~~

[Source · page 13](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=13)

</details>


## Card 6

**46 · POD CANNOT RESOLVE SERVICE NAME**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k exec pod -- nslookup service-name

IMPORTANT

mysql

works.

Cross-namespace:
      mysql.default.svc.cluster.local

needed.
~~~~

[Source · page 14](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=14)

</details>


## Card 7

**47 · EMPTYDIR QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

EmptyDir dies with Pod

CHECK
      k describe pod

FIX
      volumes:

      volumeMounts:
~~~~

[Source · page 14](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=14)

</details>


## Card 8

**48 · PVC QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

PVC = persistent.

MOST COMMON ISSUE

PVC Pending

CHECK
      k get pvc

      k describe pvc

FIX
      storageClassName

      accessModes

      resources.requests.storage
~~~~

[Source · page 14](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=14)

</details>


## Card 9

**49 · MULTI-CONTAINER POD QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TRAP

Wrong container logs.

CHECK
      k logs pod -c container-name

IMPORTANT

Without:
      -c

you may debug wrong container.
~~~~

[Source · page 14](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=14)

</details>


## Card 10

**50 · SIDECAR QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

Sidecar shares volume.

CHECK
      k describe pod

FIX
      emptyDir:
~~~~

[Source · page 15](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=15)

</details>


## Card 11

**51 · INITCONTAINER QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

Main container waits for InitContainer.

SYMPTOM

Pod stuck Init:0/1

CHECK
      k describe pod

FIX

Fix InitContainer FIRST.
~~~~

[Source · page 15](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=15)

</details>


## Card 12

**52 · CONFIGMAP VOLUME QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

Each key becomes a file.

EXAMPLE

foo=lala
bar=lolo

Mounted path:
      /etc/config

Files:
      /etc/config/foo

      /etc/config/bar

HUGE TRAP

People expect env vars automatically.

CHECK
      k exec pod -- ls /etc/config
~~~~

[Source · page 15](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=15)

</details>


## Card 13

**53 · SECRET ENV QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TRAP

Wrong key name.

CHECK
     k get secret -o yaml

VERIFY INSIDE POD
     k exec pod -- env
~~~~

[Source · page 16](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=16)

</details>


## Card 14

**54 · RBAC QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
THE GOLDEN COMMAND
     kubectl auth can-i

CHECK FLOW
     k describe role

     k describe rolebinding

     kubectl auth can-i

HUGE TRAP

RoleBinding namespace mismatch.
~~~~

[Source · page 16](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=16)

</details>


## Card 15

**55 · RESOURCE REQUESTS/LIMITS QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

Requests = minimum guaranteed
Limits = maximum allowed

CHECK
     k describe pod

IMPORTANT

OOMKilled means limit too low.
~~~~

[Source · page 16](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=16)

</details>


## Card 16

**56 · LIMITRANGE QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
PURPOSE

Default namespace limits.

MOST COMMON TRAP

Pod created without limits.

Namespace rejects Pod.

CHECK
     k describe limitrange
~~~~

[Source · page 16](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=16)

</details>


## Card 17

**57 · RESOURCEQUOTA QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
PURPOSE

Namespace-wide resource cap.

ERROR

Exceeded quota

CHECK

      k describe quota

FIX

Reduce requests/limits.
~~~~

[Source · page 16](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=16)

</details>


## Card 18

**58 · NETWORKPOLICY QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TRAP

Policy selector matches NO pods.

CHECK
      k get pods --show-labels

      k describe netpol

SECOND BIGGEST TRAP

DNS blocked.

CHECK
      k exec pod -- nslookup kubernetes.default

THIRD BIGGEST TRAP

Ingress allowed.
Egress forgotten.

IMPORTANT

Policies can affect BOTH directions.
~~~~

[Source · page 17](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=17)

</details>


## Card 19

**59 · INGRESS QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TRAP

Ingress backend service wrong.

CHECK
      k describe ingress

THEN
      k get svc

      k get endpoints

IMPORTANT

Most Ingress failures are actually:

Service failures
~~~~

[Source · page 17](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=17)

</details>


## Card 20

**60 · THE BIGGEST UNIVERSAL CKAD HACK**

<details>
<summary>Show notes</summary>

~~~~text
ALWAYS DO THIS
      k get pods

      k describe pod

      k logs pod

      k get svc

      k get endpoints

      k get events

This solves MOST exam issues.
~~~~

[Source · page 17](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=17)

</details>
