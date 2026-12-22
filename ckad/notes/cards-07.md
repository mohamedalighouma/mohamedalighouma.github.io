[← Study index](README.md) · [All cards](patterns.md)

# Configuration checks

- [121 · IF CONFIGMAP DOESN’T WORK](#card-1)
- [122 · IF SECRET DOESN’T WORK](#card-2)
- [123 · IF SERVICE EXISTS BUT CONNECTION REFUSED](#card-3)
- [124 · IF MULTI-CONTAINER POD FAILS](#card-4)
- [125 · IF INITCONTAINER STUCK](#card-5)
- [126 · IF SERVICEACCOUNT ACCESS FAILS](#card-6)
- [127 · IF POD CANNOT WRITE FILES](#card-7)
- [128 · IF HPA DOESN’T SCALE](#card-8)
- [129 · IF CRONJOB DOESN’T RUN](#card-9)
- [130 · IF YAML KEEPS BREAKING](#card-10)
- [131 · THE BIGGEST EXAM PATTERN](#card-11)
- [132 · THE FASTEST UNIVERSAL DEBUGGING METHOD](#card-12)
- [133 · THE MOST IMPORTANT CKAD COMMANDS](#card-13)
- [134 · THE REAL DIFFERENCE BETWEEN PASS & FAIL](#card-14)
- [135 · THE “SERVICE BROKEN” REFLEX](#card-15)
- [136 · THE “POD BROKEN” REFLEX](#card-16)
- [137 · THE “APP CRASHING” REFLEX](#card-17)
- [138 · THE “NETWORK BROKEN” REFLEX](#card-18)
- [139 · THE “RBAC BROKEN” REFLEX](#card-19)
- [140 · THE “YAML BROKEN” REFLEX](#card-20)

## Card 1

**121 · IF CONFIGMAP DOESN’T WORK**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

Wrong key
Wrong mount
env vs envFrom

CHECK
     k exec pod -- env

     k exec pod -- ls /path
~~~~

[Source · page 33](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=33)

</details>


## Card 2

**122 · IF SECRET DOESN’T WORK**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

Wrong key
Wrong secret name

CHECK
     k get secret -o yaml
~~~~

[Source · page 33](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=33)

</details>


## Card 3

**123 · IF SERVICE EXISTS BUT CONNECTION REFUSED**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:
     targetPort mismatch

CHECK
     k describe svc

     k describe pod

HUGE TRAP
     targetPort: 8080

     containerPort: 80
~~~~

[Source · page 33](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=33)

</details>


## Card 4

**124 · IF MULTI-CONTAINER POD FAILS**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

Wrong container logs
Shared volume issue

CHECK
     k logs pod -c container
~~~~

[Source · page 33](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=33)

</details>


## Card 5

**125 · IF INITCONTAINER STUCK**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

Main container waits forever

CHECK
     k describe pod

Look:

Init Containers
~~~~

[Source · page 33](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=33)

</details>


## Card 6

**126 · IF SERVICEACCOUNT ACCESS FAILS**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

RoleBinding namespace

CHECK
     k describe rolebinding
~~~~

[Source · page 33](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=33)

</details>


## Card 7

**127 · IF POD CANNOT WRITE FILES**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:
     runAsUser

     fsGroup

     readonly mount

CHECK
     k exec pod -- id

     k exec pod -- ls -l
~~~~

[Source · page 34](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=34)

</details>


## Card 8

**128 · IF HPA DOESN’T SCALE**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

No CPU requests
metrics-server

CHECK
     k top pods

HUGE RULE

HPA requires CPU requests.
~~~~

[Source · page 34](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=34)

</details>


## Card 9

**129 · IF CRONJOB DOESN’T RUN**

<details>
<summary>Show notes</summary>

~~~~text
DO NOT WAIT.

TEST
     kubectl create job --from=cronjob/name test
~~~~

[Source · page 34](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=34)

</details>


## Card 10

**130 · IF YAML KEEPS BREAKING**

<details>
<summary>Show notes</summary>

~~~~text
Instantly think:

Generate YAML first

NEVER START EMPTY
     k run nginx --image=nginx \

--dry-run=client -o yaml

HUGE TIME SAVER

Avoids:

indentation mistakes
apiVersion mistakes
structure mistakes
~~~~

[Source · page 34](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=34)

</details>


## Card 11

**131 · THE BIGGEST EXAM PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Most questions are really:

Find mismatch

Examples:

Service = selector vs labels
Probe = path vs app
Secret = key vs reference
RBAC = namespace vs binding
Volume = volume name vs mount
NetworkPolicy = selector vs labels
~~~~

[Source · page 34](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=34)

</details>


## Card 12

**132 · THE FASTEST UNIVERSAL DEBUGGING METHOD**

<details>
<summary>Show notes</summary>

~~~~text
1
      k get pods

2
      k describe pod

3
      k logs pod

If restart:
      k logs pod --previous

4
      k get svc

      k get endpoints

5
      k get events

6
      kubectl auth can-i
~~~~

[Source · page 35](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=35)

</details>


## Card 13

**133 · THE MOST IMPORTANT CKAD COMMANDS**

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

These solve MOST exam issues.
~~~~

[Source · page 35](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=35)

</details>


## Card 14

**134 · THE REAL DIFFERENCE BETWEEN PASS & FAIL**

<details>
<summary>Show notes</summary>

~~~~text
Failing candidates:

debug randomly
panic
rewrite YAML manually

Passing candidates:

recognize patterns instantly
~~~~

[Source · page 35](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=35)

</details>


## Card 15

**135 · THE “SERVICE BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
ALWAYS
    k get svc

    k get endpoints

WHY?

Service without endpoints = useless
~~~~

[Source · page 37](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=37)

</details>


## Card 16

**136 · THE “POD BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
ALWAYS
    k describe pod

WHY?

Events section solves MANY questions.

COMMON GOLDEN ERRORS

ErrImagePull = Bad image
ImagePullBackOff = Pull failed
OOMKilled = Memory issue
FailedScheduling = Resource issue
FailedMount = Volume issue
~~~~

[Source · page 37](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=37)

</details>


## Card 17

**137 · THE “APP CRASHING” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
ALWAYS
    k logs pod --previous

HUGE TRAP

People waste time with:
    k describe pod

before checking logs.
~~~~

[Source · page 37](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=37)

</details>


## Card 18

**138 · THE “NETWORK BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
STEP 1
    nslookup service-name

STEP 2
    wget -qO- service-name

STEP 3
    k get endpoints

THIS FLOW SOLVES MOST NETWORK QUESTIONS
~~~~

[Source · page 37](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=37)

</details>


## Card 19

**139 · THE “RBAC BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
ALWAYS
     kubectl auth can-i

EXAMPLE
     kubectl auth can-i list pods \

--as system:serviceaccount:dev:app
~~~~

[Source · page 38](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=38)

</details>


## Card 20

**140 · THE “YAML BROKEN” REFLEX**

<details>
<summary>Show notes</summary>

~~~~text
NEVER WRITE FROM SCRATCH

ALWAYS GENERATE
     k run nginx --image=nginx \

--dry-run=client -o yaml

WHY?

Avoids:
indentation
wrong apiVersion
wrong structure
~~~~

[Source · page 38](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=38)

</details>
