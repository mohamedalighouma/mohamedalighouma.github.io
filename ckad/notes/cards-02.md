[← Study index](README.md) · [All cards](patterns.md)

# Traffic and environment checks

- [21 · QUESTIONS THAT WASTE TIME](#card-1)
- [22 · BEST EXAM STRATEGY](#card-2)
- [23 · GOLDEN COMMANDS TO MEMORIZE](#card-3)
- [24 · THE REAL CKAD SECRET](#card-4)
- [22 · SERVICE EXISTS BUT NO TRAFFIC](#card-5)
- [23 · DNS NOT WORKING](#card-6)
- [24 · ENV VARIABLE NOT PRESENT](#card-7)
- [25 · SECRET MOUNTED BUT FILE EMPTY](#card-8)
- [26 · DEPLOYMENT UPDATE NOT WORKING](#card-9)
- [27 · HPA NOT SCALING](#card-10)
- [28 · POD CANNOT WRITE FILES](#card-11)
- [29 · SECURITYCONTEXT QUESTIONS](#card-12)
- [30 · CAPABILITIES QUESTIONS](#card-13)
- [31 · LIVENESS PROBE KILLS HEALTHY APP](#card-14)
- [32 · POD CAN’T START AFTER NODE RESTART](#card-15)
- [33 · DAEMONSET QUESTIONS](#card-16)
- [34 · STATEFULSET QUESTIONS](#card-17)
- [35 · JOB FAILS](#card-18)
- [36 · CRONJOB NOT RUNNING](#card-19)
- [37 · INGRESS RETURNS 404](#card-20)
- [38 · YAML GENERATION HACK](#card-21)
- [39 · kubectl explain = EXAM CHEATCODE](#card-22)
- [40 · THE MOST IMPORTANT CKAD SKILL](#card-23)

## Card 1

**21 · QUESTIONS THAT WASTE TIME**

<details>
<summary>Show notes</summary>

~~~~text
NetworkPolicy
Ingress
RBAC debugging

Do easier questions first.
~~~~

[Source · page 5](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=5)

</details>


## Card 2

**22 · BEST EXAM STRATEGY**

<details>
<summary>Show notes</summary>

~~~~text
FIRST PASS
Easy questions only

SECOND PASS
Debugging questions

LAST PASS
NetworkPolicy / hard RBAC
~~~~

[Source · page 5](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=5)

</details>


## Card 3

**23 · GOLDEN COMMANDS TO MEMORIZE**

<details>
<summary>Show notes</summary>

~~~~text
k get all

    k describe

    k logs

    k logs --previous

    k exec -it

    k get endpoints

    k get events

    kubectl explain

    kubectl auth can-i
~~~~

[Source · page 6](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=6)

</details>


## Card 4

**24 · THE REAL CKAD SECRET**

<details>
<summary>Show notes</summary>

~~~~text
People fail because:

panic
slow debugging
manual YAML writing

People pass because:

pattern recognition
fast verification
systematic debugging
~~~~

[Source · page 6](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=6)

</details>


## Card 5

**22 · SERVICE EXISTS BUT NO TRAFFIC**

<details>
<summary>Show notes</summary>

~~~~text
Endpoints EXIST.

But app still fails.

MOST COMMON CAUSES

Wrong targetPort ~60%
App listening different port ~30%
App binds localhost only ~10%

CHECK
      k describe svc

      k describe pod

IMPORTANT
      targetPort: 8080

      containerPort: 80

Mismatch.

FIX

Match ports.
~~~~

[Source · page 7](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=7)

</details>


## Card 6

**23 · DNS NOT WORKING**

<details>
<summary>Show notes</summary>

~~~~text
Symptoms

nslookup fails
service-name unresolved

CHECK
      k exec pod -- nslookup kubernetes.default

ROOT CAUSES

NetworkPolicy blocks DNS ~50%
Wrong service name ~40%
Wrong namespace ~10%

FIX

Allow UDP/TCP 53

IMPORTANT TRAP

mysql

works.

Cross-namespace:
      mysql.default.svc.cluster.local

needed.
~~~~

[Source · page 7](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=7)

</details>


## Card 7

**24 · ENV VARIABLE NOT PRESENT**

<details>
<summary>Show notes</summary>

~~~~text
Symptoms

App crashes
Missing configuration

CHECK
      k exec pod -- env

ROOT CAUSES

Wrong key ~50%
Wrong ConfigMap name ~30%
Forgot envFrom ~20%

FIX

Verify:
      configMapKeyRef:

vs:
      configMapRef:

BIG difference.
~~~~

[Source · page 8](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=8)

</details>


## Card 8

**25 · SECRET MOUNTED BUT FILE EMPTY**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k exec pod -- ls /mount

      k exec pod -- cat /mount/file

FIX

Correct secret key names.
~~~~

[Source · page 8](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=8)

</details>


## Card 9

**26 · DEPLOYMENT UPDATE NOT WORKING**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k rollout status deployment/web

FIX FLOW
      k get pods

      k describe pod

      k logs pod

HUGE TRAP

READY 0/3

Meaning rollout failed.
~~~~

[Source · page 8](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=8)

</details>


## Card 10

**27 · HPA NOT SCALING**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k top pods

IMPORTANT

HPA requires CPU requests.

Without CPU requests:

No scaling
~~~~

[Source · page 8](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=8)

</details>


## Card 11

**28 · POD CANNOT WRITE FILES**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k exec pod -- id

      k exec pod -- ls -l

FIX
      fsGroup:

      runAsUser:
~~~~

[Source · page 9](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=9)

</details>


## Card 12

**29 · SECURITYCONTEXT QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
MOST COMMON TASKS
      runAsUser

runAsNonRoot
drop capabilities
privileged false

CHECK
      k exec pod -- id

FIX
      securityContext:

      runAsUser: 1000
~~~~

[Source · page 9](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=9)

</details>


## Card 13

**30 · CAPABILITIES QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
MOST COMMON
      drop:

- ALL

or:
      add:

- NET_ADMIN

HUGE TRAP

Wrong indentation.

CHECK
      k get pod -o yaml
~~~~

[Source · page 9](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=9)

</details>


## Card 14

**31 · LIVENESS PROBE KILLS HEALTHY APP**

<details>
<summary>Show notes</summary>

~~~~text
Symptoms

Restart count increasing

CHECK
      k describe pod

Read:

Liveness probe failed

FIX

Increase delay.
~~~~

[Source · page 9](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=9)

</details>


## Card 15

**32 · POD CAN’T START AFTER NODE RESTART**

<details>
<summary>Show notes</summary>

~~~~text
BIG LESSON

EmptyDir is temporary
~~~~

[Source · page 10](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=10)

</details>


## Card 16

**33 · DAEMONSET QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

1 Pod per Node

CHECK
      k get ds

      k get pods -o wide

FIX

Add tolerations.
~~~~

[Source · page 10](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=10)

</details>


## Card 17

**34 · STATEFULSET QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
BIG RULE

0→1→2

CHECK
      k get pvc
~~~~

[Source · page 10](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=10)

</details>


## Card 18

**35 · JOB FAILS**

<details>
<summary>Show notes</summary>

~~~~text
CHECK
      k logs job/name

ROOT CAUSES

Bad command ~70%
Wrong image ~20%
Missing dependency ~10%
~~~~

[Source · page 10](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=10)

</details>


## Card 19

**36 · CRONJOB NOT RUNNING**

<details>
<summary>Show notes</summary>

~~~~text
BIGGEST TRAP

People wait.

DON’T.

TEST MANUALLY
      kubectl create job --from=cronjob/myjob test
~~~~

[Source · page 10](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=10)

</details>


## Card 20

**37 · INGRESS RETURNS 404**

<details>
<summary>Show notes</summary>

~~~~text
ROOT CAUSES

Wrong host ~50%
Wrong path ~30%
Service broken ~20%

TEST
      curl -H "Host: example.com" http://IP

HUGE TRAP

You MUST send Host header.
~~~~

[Source · page 10](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=10)

</details>


## Card 21

**38 · YAML GENERATION HACK**

<details>
<summary>Show notes</summary>

~~~~text
NEVER START EMPTY

Always:
         k run nginx --image=nginx --dry-run=client -o yaml

BIG TIME SAVER

You avoid:

apiVersion mistakes
indentation mistakes
field mistakes
~~~~

[Source · page 11](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=11)

</details>


## Card 22

**39 · kubectl explain = EXAM CHEATCODE**

<details>
<summary>Show notes</summary>

~~~~text
USE
         kubectl explain pod.spec.containers.livenessProbe

HUGE ADVANTAGE

Faster than docs.
~~~~

[Source · page 11](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=11)

</details>


## Card 23

**40 · THE MOST IMPORTANT CKAD SKILL**

<details>
<summary>Show notes</summary>

~~~~text
NOT YAML.

NOT theory.

It is:

Fast systematic debugging

THE UNIVERSAL EXAM FLOW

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
         kubectl auth can-i
~~~~

[Source · page 11](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=11)

</details>
