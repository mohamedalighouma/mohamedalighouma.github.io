[← Study index](README.md) · [All cards](patterns.md)

# Private registries and runtime errors

- [101 · POD CAN’T PULL PRIVATE IMAGE](#card-1)
- [102 · PVC MOUNT FAILS](#card-2)
- [103 · JOB NEVER COMPLETES](#card-3)
- [104 · CRONJOB DOESN’T RUN](#card-4)
- [105 · ROLEBINDING LOOKS CORRECT BUT ACCESS DENIED](#card-5)
- [106 · SERVICEACCOUNT TOKEN QUESTIONS](#card-6)
- [107 · RESOURCEQUOTA BLOCKS EVERYTHING](#card-7)
- [108 · LIMITRANGE REJECTS POD](#card-8)
- [109 · THE MOST IMPORTANT SERVICE DEBUGGING FLOW](#card-9)
- [110 · THE MOST IMPORTANT POD DEBUGGING FLOW](#card-10)
- [111 · THE BIGGEST CKAD EXAM SECRET](#card-11)
- [112 · IF YOU SEE “CrashLoopBackOff”](#card-12)
- [113 · IF YOU SEE “Running” BUT APP FAILS](#card-13)
- [114 · IF YOU SEE “” IN ENDPOINTS](#card-14)
- [115 · IF YOU SEE “ImagePullBackOff”](#card-15)
- [116 · IF YOU SEE “OOMKilled”](#card-16)
- [117 · IF YOU SEE “Pending”](#card-17)
- [118 · IF NETWORKPOLICY FAILS](#card-18)
- [119 · IF INGRESS RETURNS 404](#card-19)
- [120 · IF RBAC FAILS](#card-20)

## Card 1

**101 · POD CAN’T PULL PRIVATE IMAGE**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k describe pod

FIX
      imagePullSecrets:
~~~~

[Source · page 28](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=28)

</details>


## Card 2

**102 · PVC MOUNT FAILS**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k describe pod

      k get pvc
~~~~

[Source · page 28](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=28)

</details>


## Card 3

**103 · JOB NEVER COMPLETES**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k logs job/name

HUGE RULE

Jobs should:

finish and exit
~~~~

[Source · page 28](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=28)

</details>


## Card 4

**104 · CRONJOB DOESN’T RUN**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TIME WASTER

Waiting.

FASTEST TEST
      kubectl create job --from=cronjob/name test
~~~~

[Source · page 28](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=28)

</details>


## Card 5

**105 · ROLEBINDING LOOKS CORRECT BUT ACCESS DENIED**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k describe rolebinding

VERIFY
      kubectl auth can-i
~~~~

[Source · page 28](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=28)

</details>


## Card 6

**106 · SERVICEACCOUNT TOKEN QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k exec pod -- ls /var/run/secrets/kubernetes.io/serviceaccount

IMPORTANT

Modern Kubernetes uses projected tokens.
~~~~

[Source · page 28](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=28)

</details>


## Card 7

**107 · RESOURCEQUOTA BLOCKS EVERYTHING**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOMS

Forbidden
Exceeded quota

CHECK
      k describe quota

FIX

Reduce requests.
~~~~

[Source · page 29](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=29)

</details>


## Card 8

**108 · LIMITRANGE REJECTS POD**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOMS

must specify limits

CHECK
      k describe limitrange

FIX
      resources:
~~~~

[Source · page 29](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=29)

</details>


## Card 9

**109 · THE MOST IMPORTANT SERVICE DEBUGGING FLOW**

<details>
<summary>Show notes</summary>

~~~~text
1
      k get svc

2
      k get endpoints

3
      k get pods --show-labels

4
      k describe svc
~~~~

[Source · page 29](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=29)

</details>


## Card 10

**110 · THE MOST IMPORTANT POD DEBUGGING FLOW**

<details>
<summary>Show notes</summary>

~~~~text
1
      k get pods

2
      k describe pod

3
      k logs pod

4

If restart:
      k logs pod --previous
~~~~

[Source · page 29](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=29)

</details>


## Card 11

**111 · THE BIGGEST CKAD EXAM SECRET**

<details>
<summary>Show notes</summary>

~~~~text
The exam is mostly:

Repeated troubleshooting patterns

NOT advanced Kubernetes engineering.

FAST THINKING:

“No endpoints → selector problem”
“CrashLoopBackOff → logs --previous”
“Forbidden → RBAC or quota”
“Running but not Ready → readiness probe”
~~~~

[Source · page 29](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=29)

</details>


## Card 12

**112 · IF YOU SEE “CrashLoopBackOff”**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

logs --previous

NOT THIS
      k logs pod

THIS
      k logs pod --previous

WHY?

Current container already restarted.
~~~~

[Source · page 31](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=31)

</details>


## Card 13

**113 · IF YOU SEE “Running” BUT APP FAILS**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

Readiness probe

CHECK
      k get pods

If:

0/1

or:

1/2

then:

Pod not Ready
~~~~

[Source · page 31](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=31)

</details>


## Card 14

**114 · IF YOU SEE “” IN ENDPOINTS**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

Selector mismatch

CHECK
      k get pods --show-labels

      k describe svc
~~~~

[Source · page 31](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=31)

</details>


## Card 15

**115 · IF YOU SEE “ImagePullBackOff”**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

Image typo

CHECK
      k describe pod

Example:
      image: nginxx
~~~~

[Source · page 31](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=31)

</details>


## Card 16

**116 · IF YOU SEE “OOMKilled”**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

memory limit too low

CHECK
      k describe pod

FIX
      limits.memory
~~~~

[Source · page 32](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=32)

</details>


## Card 17

**117 · IF YOU SEE “Pending”**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

PVC
Resources
Taints

FIRST COMMAND
      k describe pod
~~~~

[Source · page 32](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=32)

</details>


## Card 18

**118 · IF NETWORKPOLICY FAILS**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

DNS blocked
Selector mismatch

TEST DNS
      k exec pod -- nslookup kubernetes.default

HUGE TRAP

Ingress allowed.
Egress blocked.
~~~~

[Source · page 32](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=32)

</details>


## Card 19

**119 · IF INGRESS RETURNS 404**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

Wrong host/path

TEST
      curl -H "Host: example.com" http://IP

HUGE TRAP

Forgetting Host header.
~~~~

[Source · page 32](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=32)

</details>


## Card 20

**120 · IF RBAC FAILS**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:
      kubectl auth can-i

CHECK
      kubectl auth can-i get pods \

--as system:serviceaccount:dev:app
~~~~

[Source · page 32](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=32)

</details>
