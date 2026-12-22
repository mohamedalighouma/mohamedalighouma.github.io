[← Study index](README.md) · [All cards](patterns.md)

# Exam priorities

- [0 · THE MOST IMPORTANT CKAD RULE](#card-1)
- [1 · MOST COMMON QUESTION TYPES (VERY IMPORTANT)](#card-2)
- [2 · THE BIGGEST CKAD TRAP](#card-3)
- [3 · MOST COMMON REAL PROBLEM](#card-4)
- [4 · POD RUNNING BUT APP STILL BROKEN](#card-5)
- [5 · CRASHLOOPBACKOFF](#card-6)
- [6 · IMAGEPULLBACKOFF](#card-7)
- [7 · PENDING POD](#card-8)
- [8 · NETWORKPOLICY](#card-9)
- [9 · INGRESS](#card-10)
- [10 · RBAC](#card-11)
- [11 · CONFIGMAPS](#card-12)
- [12 · SECRETS](#card-13)
- [13 · RESOURCE LIMITS](#card-14)
- [14 · RESOURCEQUOTA](#card-15)
- [15 · MULTI-CONTAINER PODS](#card-16)
- [16 · VOLUME QUESTIONS](#card-17)
- [17 · HELM](#card-18)
- [18 · MOST IMPORTANT DEBUGGING WORKFLOW](#card-19)
- [19 · QUESTIONS ALMOST ALWAYS PRESENT](#card-20)
- [20 · QUESTIONS THAT ARE RARE](#card-21)

## Card 1

**0 · THE MOST IMPORTANT CKAD RULE**

<details>
<summary>Show notes</summary>

~~~~text
CKAD is mostly:

Debugging + verification + speed

NOT memorization.
~~~~

[Source · page 1](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=1)

</details>


## Card 2

**1 · MOST COMMON QUESTION TYPES (VERY IMPORTANT)**

<details>
<summary>Show notes</summary>

~~~~text
Pods / Deployments / Services ~90%
ConfigMaps / Secrets ~80%
Resource limits / requests ~70%
Probes ~70%
Multi-container Pods ~60%
RBAC basics ~50%
NetworkPolicy ~40%
Ingress ~40%
PVC / volumes ~40%
Helm ~30%
StatefulSet ~20%
CRDs / Operators ~10%
~~~~

[Source · page 1](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=1)

</details>


## Card 3

**2 · THE BIGGEST CKAD TRAP**

<details>
<summary>Show notes</summary>

~~~~text
WRONG CONTEXT

Before EVERY question:
     kubectl config current-context

Perfect answer in wrong cluster:

ZERO points
~~~~

[Source · page 1](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=1)

</details>


## Card 4

**3 · MOST COMMON REAL PROBLEM**

<details>
<summary>Show notes</summary>

~~~~text
SERVICE NOT WORKING

Symptoms:

curl fails
wget fails
No response
Timeout

80% cause:

Selector mismatch

FIRST COMMANDS
      k get svc

      k describe svc

      k get endpoints

      k get pods --show-labels

If k get endpoints shows <none>

Usually:
Wrong selector ~80%
Pods not Ready ~15%
Wrong namespace ~5%

FAST FIX
      k describe svc

Compare with:
      k get pods --show-labels
~~~~

[Source · page 1](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=1)

</details>


## Card 5

**4 · POD RUNNING BUT APP STILL BROKEN**

<details>
<summary>Show notes</summary>

~~~~text
Usually:
READINESS PROBE

CHECK
      k get pods

If:
0/1
1/2

Then Pod not Ready.

NEXT COMMAND
      k describe pod <pod>

Read:
Readiness probe failed
~~~~

[Source · page 2](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=2)

</details>


## Card 6

**5 · CRASHLOOPBACKOFF**

<details>
<summary>Show notes</summary>

~~~~text
EXTREMELY common.

NEVER only:
      k logs pod

ALWAYS:
      k logs <pod> --previous

CHECK FLOW
      k describe pod

      k logs pod --previous
~~~~

[Source · page 2](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=2)

</details>


## Card 7

**6 · IMAGEPULLBACKOFF**

<details>
<summary>Show notes</summary>

~~~~text
CHECK

    k describe pod

Most common:
Wrong image/tag ~80%

Exam trap:
    image: nginxx

Should be:
    image: nginx
~~~~

[Source · page 2](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=2)

</details>


## Card 8

**7 · PENDING POD**

<details>
<summary>Show notes</summary>

~~~~text
FIRST COMMAND
    k describe pod

CHECK PVC
    k get pvc

If Pending:
storage issue.
~~~~

[Source · page 3](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=3)

</details>


## Card 9

**8 · NETWORKPOLICY**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST RULE

WHITELISTS

CHECK
    k describe netpol

    k get pods --show-labels

TEST DNS
    k exec pod -- nslookup kubernetes.default

Allow UDP/TCP 53.
~~~~

[Source · page 3](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=3)

</details>


## Card 10

**9 · INGRESS**

<details>
<summary>Show notes</summary>

~~~~text
CHECK FLOW
    k describe ingress

    k get svc

    k get endpoints

BIG TRAP

Service broken
NOT ingress
~~~~

[Source · page 3](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=3)

</details>


## Card 11

**10 · RBAC**

<details>
<summary>Show notes</summary>

~~~~text
THE COMMAND
    kubectl auth can-i

CHECK
    k describe rolebinding
~~~~

[Source · page 3](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=3)

</details>


## Card 12

**11 · CONFIGMAPS**

<details>
<summary>Show notes</summary>

~~~~text
VERIFY
     k exec pod -- env

     k exec pod -- ls /path
~~~~

[Source · page 3](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=3)

</details>


## Card 13

**12 · SECRETS**

<details>
<summary>Show notes</summary>

~~~~text
VERIFY
     k get secret secret-name -o yaml

Decode:
     echo VALUE | base64 -d
~~~~

[Source · page 4](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=4)

</details>


## Card 14

**13 · RESOURCE LIMITS**

<details>
<summary>Show notes</summary>

~~~~text
IMPORTANT

requests = minimum
limits = maximum

VERIFY
     k describe pod
~~~~

[Source · page 4](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=4)

</details>


## Card 15

**14 · RESOURCEQUOTA**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
     k describe quota -n namespace

Most common fix:
Reduce requests/limits
~~~~

[Source · page 4](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=4)

</details>


## Card 16

**15 · MULTI-CONTAINER PODS**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TRAP

InitContainer failed

CHECK
     k describe pod

Read:
Init Containers
~~~~

[Source · page 4](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=4)

</details>


## Card 17

**16 · VOLUME QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
EmptyDir = temporary
PVC = persistent

VERIFY
     echo hello > /data/test

Restart Pod

If file disappears:
EmptyDir
~~~~

[Source · page 4](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=4)

</details>


## Card 18

**17 · HELM**

<details>
<summary>Show notes</summary>

~~~~text
IMPORTANT COMMANDS
     helm list

      helm install

      helm upgrade

      helm rollback

      helm status

CHECK
      helm list -A
~~~~

[Source · page 4](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=4)

</details>


## Card 19

**18 · MOST IMPORTANT DEBUGGING WORKFLOW**

<details>
<summary>Show notes</summary>

~~~~text
Step 1
      k get pods

Step 2
      k describe pod

Step 3
      k logs pod

If restart:
      k logs pod --previous

Step 4
      k get events
~~~~

[Source · page 5](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=5)

</details>


## Card 20

**19 · QUESTIONS ALMOST ALWAYS PRESENT**

<details>
<summary>Show notes</summary>

~~~~text
Pod creation
Deployment
Service
ConfigMap
Secret
Resource limits
Probes
~~~~

[Source · page 5](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=5)

</details>


## Card 21

**20 · QUESTIONS THAT ARE RARE**

<details>
<summary>Show notes</summary>

~~~~text
CRDs
Operators
Advanced scheduling
Advanced security
~~~~

[Source · page 5](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=5)

</details>
