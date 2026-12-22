[← Study index](README.md) · [All cards](patterns.md)

# Resource creation

- [161 · “CREATE A CONFIGMAP AND USE IT”](#card-1)
- [162 · “CREATE A SECRET AND CONSUME IT”](#card-2)
- [163 · “FIX THE INGRESS”](#card-3)
- [164 · “FIX THE RBAC”](#card-4)
- [165 · “FIX THE RESOURCE LIMITS”](#card-5)
- [166 · “FIX THE PVC”](#card-6)
- [167 · “FIX THE MULTI-CONTAINER POD”](#card-7)
- [168 · “FIX THE INITCONTAINER”](#card-8)
- [169 · “FIX THE CRONJOB”](#card-9)
- [170 · “FIX THE DEPLOYMENT”](#card-10)
- [171 · “FIX THE SERVICEACCOUNT”](#card-11)
- [172 · “FIX THE YAML”](#card-12)
- [173 · “DEBUG THIS APPLICATION”](#card-13)
- [174 · THE BIGGEST EXAM MINDSET SHIFT](#card-14)
- [175 · THE REAL CKAD SUPERPOWER](#card-15)
- [176 · SERVICE SELECTOR ≠ POD LABELS](#card-16)
- [177 · WRONG targetPort](#card-17)
- [178 · WRONG CONTAINER NAME](#card-18)
- [179 · WRONG SECRET KEY](#card-19)
- [180 · WRONG CONFIGMAP KEY](#card-20)

## Card 1

**161 · “CREATE A CONFIGMAP AND USE IT”**

<details>
<summary>Show notes</summary>

~~~~text
VERIFY
      k exec pod -- env

or:
      k exec pod -- ls /config

USUAL TRAPS

Wrong key
      env vs envFrom

Wrong mountPath
~~~~

[Source · page 43](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=43)

</details>


## Card 2

**162 · “CREATE A SECRET AND CONSUME IT”**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TRAP

Wrong secret key.

VERIFY SECRET
      k get secret -o yaml

VERIFY POD
      k exec pod -- env
~~~~

[Source · page 43](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=43)

</details>


## Card 3

**163 · “FIX THE INGRESS”**

<details>
<summary>Show notes</summary>

~~~~text
DEBUG FLOW
      k describe ingress

      k get svc

      k get endpoints

HUGE RULE

Most Ingress issues are actually:

Service issues
~~~~

[Source · page 43](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=43)

</details>


## Card 4

**164 · “FIX THE RBAC”**

<details>
<summary>Show notes</summary>

~~~~text
GOLDEN COMMAND
      kubectl auth can-i

FAST CHECK
      kubectl auth can-i get pods \

--as system:serviceaccount:dev:app

COMMON ROOT CAUSES

Wrong namespace
Wrong RoleBinding
Wrong ServiceAccount
~~~~

[Source · page 43](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=43)

</details>


## Card 5

**165 · “FIX THE RESOURCE LIMITS”**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOMS
     OOMKilled

     Pending

Exceeded quota

DEBUG
     k describe pod

     k describe quota

HUGE RULE
     OOMKilled = limit too low

     Pending = request too high
~~~~

[Source · page 44](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=44)

</details>


## Card 6

**166 · “FIX THE PVC”**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST ISSUE

PVC Pending

CHECK
     k get pvc

     k describe pvc

ROOT CAUSES

No StorageClass
Wrong access mode
No PV available
~~~~

[Source · page 44](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=44)

</details>


## Card 7

**167 · “FIX THE MULTI-CONTAINER POD”**

<details>
<summary>Show notes</summary>

~~~~text
DEBUG
     k logs pod -c container

     k describe pod

MOST COMMON ISSUES

Wrong logs container
Shared volume missing
Wrong mountPath
~~~~

[Source · page 44](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=44)

</details>


## Card 8

**168 · “FIX THE INITCONTAINER”**

<details>
<summary>Show notes</summary>

~~~~text
SYMPTOM

Init:0/1

DEBUG
     k describe pod

HUGE RULE

Main container NEVER starts until Init succeeds.
~~~~

[Source · page 44](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=44)

</details>


## Card 9

**169 · “FIX THE CRONJOB”**

<details>
<summary>Show notes</summary>

~~~~text
HUGE TIME SAVER

DO NOT WAIT FOR SCHEDULE.

TEST DIRECTLY
     kubectl create job --from=cronjob/name test
~~~~

[Source · page 45](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=45)

</details>


## Card 10

**170 · “FIX THE DEPLOYMENT”**

<details>
<summary>Show notes</summary>

~~~~text
DEBUG FLOW
     k get deployment

     k get rs

     k get pods

     k describe deployment

MOST COMMON ISSUES

Bad image
Probe failure
Selector mismatch
~~~~

[Source · page 45](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=45)

</details>


## Card 11

**171 · “FIX THE SERVICEACCOUNT”**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
     k describe pod

LOOK FOR

Service Account:

HUGE TRAP

Wrong namespace.
~~~~

[Source · page 45](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=45)

</details>


## Card 12

**172 · “FIX THE YAML”**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TIME SAVER

NEVER write from scratch.

GENERATE FIRST
     k run nginx --image=nginx \

--dry-run=client -o yaml

HUGE BENEFIT

Avoids:

indentation
apiVersion
schema mistakes
~~~~

[Source · page 45](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=45)

</details>


## Card 13

**173 · “DEBUG THIS APPLICATION”**

<details>
<summary>Show notes</summary>

~~~~text
CKAD in one sentence

UNIVERSAL DEBUG FLOW
     k get pods

       k describe pod

       k logs pod

       k logs pod --previous

       k get svc

       k get endpoints

       k get events
~~~~

[Source · page 45](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=45)

</details>


## Card 14

**174 · THE BIGGEST EXAM MINDSET SHIFT**

<details>
<summary>Show notes</summary>

~~~~text
Weak candidates think:

“I need to memorize Kubernetes”

Strong candidates think:

“I need to recognize failure patterns fast”
~~~~

[Source · page 46](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=46)

</details>


## Card 15

**175 · THE REAL CKAD SUPERPOWER**

<details>
<summary>Show notes</summary>

~~~~text
NOT YAML memorization.
NOT theory.
NOT advanced architecture.

The REAL superpower:

Fast troubleshooting reflexes

That is what saves:

time
stress
points
~~~~

[Source · page 46](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=46)

</details>


## Card 16

**176 · SERVICE SELECTOR ≠ POD LABELS**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE

Service:

selector:
app: web

Pod:

labels:
app: nginx

RESULT

No endpoints

FAST CHECK
       k get pods --show-labels

       k describe svc
~~~~

[Source · page 47](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=47)

</details>


## Card 17

**177 · WRONG targetPort**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE

Service:

targetPort: 8080

Container:

containerPort: 80

RESULT

Connection refused

FAST CHECK
       k describe svc

       k describe pod
~~~~

[Source · page 47](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=47)

</details>


## Card 18

**178 · WRONG CONTAINER NAME**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE
       k logs pod -c nginx

But real name:

web

FIX
       k describe pod
~~~~

[Source · page 47](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=47)

</details>


## Card 19

**179 · WRONG SECRET KEY**

<details>
<summary>Show notes</summary>

~~~~text
EXAMPLE

Secret:

data:
password:

Pod:

secretKeyRef:
key: passwd

RESULT

env variable empty

FAST CHECK
       k get secret -o yaml
~~~~

[Source · page 48](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=48)

</details>


## Card 20

**180 · WRONG CONFIGMAP KEY**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
       k get cm -o yaml

HUGE RULE

Keys MUST match EXACTLY.
~~~~

[Source · page 48](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=48)

</details>
