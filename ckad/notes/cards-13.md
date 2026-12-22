[← Study index](README.md) · [All cards](patterns.md)

# Reading tasks

- [241 · NEVER READ EVERYTHING FIRST](#card-1)
- [242 · THE “80/20 DEBUG RULE”](#card-2)
- [243 · THE “LABELS FIRST” RULE](#card-3)
- [244 · THE “ENDPOINTS TELL THE TRUTH” RULE](#card-4)
- [245 · THE “READY IS MORE IMPORTANT THAN RUNNING” RULE](#card-5)
- [246 · THE “EVENTS ARE GOLD” RULE](#card-6)
- [247 · THE “LOGS BEFORE YAML” RULE](#card-7)
- [248 · THE “PREVIOUS LOGS” RULE](#card-8)
- [249 · THE “GENERATE FIRST” RULE](#card-9)
- [250 · THE “kubectl explain” RULE](#card-10)
- [251 · THE “SHORT DEBUG LOOP” RULE](#card-11)
- [252 · THE “MOVE ON FAST” RULE](#card-12)
- [253 · THE “PARTIAL POINTS” RULE](#card-13)
- [254 · THE “NETWORKPOLICY = DNS” RULE](#card-14)
- [255 · THE “SERVICE ISSUE = ENDPOINTS” RULE](#card-15)
- [256 · THE “INGRESS ISSUE = SERVICE ISSUE” RULE](#card-16)
- [257 · THE “FORBIDDEN” RULE](#card-17)
- [258 · THE “OOMKILLED” RULE](#card-18)
- [259 · THE “PENDING” RULE](#card-19)
- [260 · THE BIGGEST CKAD EXAM SECRET](#card-20)

## Card 1

**241 · NEVER READ EVERYTHING FIRST**

<details>
<summary>Show notes</summary>

~~~~text
BAD STRATEGY

Read full YAML
Read every line
Analyze everything

BETTER STRATEGY

Find:

symptom

Then inspect ONLY related area.

EXAMPLES

no endpoints → labels/selectors
CrashLoopBackOff → logs
Pending → resources/PVC
Forbidden → RBAC/quota
Ingress 404 → host/path
~~~~

[Source · page 58](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=58)

</details>


## Card 2

**242 · THE “80/20 DEBUG RULE”**

<details>
<summary>Show notes</summary>

~~~~text
80% of issues come from:

labels/selectors
ports
namespaces
probes
env vars

HUGE LESSON

Most exam bugs are NOT advanced.

They are:

mismatches
~~~~

[Source · page 58](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=58)

</details>


## Card 3

**243 · THE “LABELS FIRST” RULE**

<details>
<summary>Show notes</summary>

~~~~text
CHECK LABELS FIRST
     k get pods --show-labels

BECAUSE LABELS DRIVE:

Service

Deployment
NetworkPolicy
ReplicaSet
~~~~

[Source · page 58](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=58)

</details>


## Card 4

**244 · THE “ENDPOINTS TELL THE TRUTH” RULE**

<details>
<summary>Show notes</summary>

~~~~text
ALWAYS CHECK
    k get endpoints

WHY?

Because endpoints reveal:

actual working backend Pods

IF EMPTY

Service routing broken.
~~~~

[Source · page 59](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=59)

</details>


## Card 5

**245 · THE “READY IS MORE IMPORTANT THAN RUNNING” RULE**

<details>
<summary>Show notes</summary>

~~~~text
WRONG THINKING

STATUS=Running means healthy

CORRECT THINKING

READY determines traffic

CHECK
    k get pods
~~~~

[Source · page 59](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=59)

</details>


## Card 6

**246 · THE “EVENTS ARE GOLD” RULE**

<details>
<summary>Show notes</summary>

~~~~text
EVENTS OFTEN GIVE:

exact root cause

ALWAYS CHECK
    k describe pod

LOOK AT

Events:
~~~~

[Source · page 59](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=59)

</details>


## Card 7

**247 · THE “LOGS BEFORE YAML” RULE**

<details>
<summary>Show notes</summary>

~~~~text
WRONG ORDER

Read 300 lines YAML

RIGHT ORDER
    k logs pod --previous

FIRST.

WHY?

Logs often solve instantly.
~~~~

[Source · page 59](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=59)

</details>


## Card 8

**248 · THE “PREVIOUS LOGS” RULE**

<details>
<summary>Show notes</summary>

~~~~text
IF RESTARTS EXIST

ALWAYS:
    k logs pod --previous

HUGE LESSON

Current container may already be fresh/restarted.
~~~~

[Source · page 59](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=59)

</details>


## Card 9

**249 · THE “GENERATE FIRST” RULE**

<details>
<summary>Show notes</summary>

~~~~text
NEVER write YAML from scratch unless forced.

GENERATE
      k run nginx --image=nginx \

--dry-run=client -o yaml

HUGE BENEFITS

Avoid:

indentation errors
apiVersion mistakes
schema mistakes
~~~~

[Source · page 60](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=60)

</details>


## Card 10

**250 · THE “kubectl explain” RULE**

<details>
<summary>Show notes</summary>

~~~~text
Do NOT memorize every field.

USE
      kubectl explain

EXAMPLES
      kubectl explain pod.spec.containers

      kubectl explain pod.spec.volumes

      kubectl explain deployment.spec.strategy

FASTER THAN DOC SEARCH
~~~~

[Source · page 60](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=60)

</details>


## Card 11

**251 · THE “SHORT DEBUG LOOP” RULE**

<details>
<summary>Show notes</summary>

~~~~text
Weak candidates:

debug randomly

Strong candidates:

run same sequence every time

UNIVERSAL FLOW
      k get pods

      k describe pod

      k logs

      k logs --previous

      k get svc

      k get endpoints
~~~~

[Source · page 60](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=60)

</details>


## Card 12

**252 · THE “MOVE ON FAST” RULE**

<details>
<summary>Show notes</summary>

~~~~text
IF STUCK > 8 MINUTES

Move on.

WHY?

One hard question can destroy:

3 easy questions
~~~~

[Source · page 60](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=60)

</details>


## Card 13

**253 · THE “PARTIAL POINTS” RULE**

<details>
<summary>Show notes</summary>

~~~~text
YOU DO NOT NEED PERFECT SCORE

You need:

passing score

HUGE MISTAKE

Over-investing time into one problem.
~~~~

[Source · page 61](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=61)

</details>


## Card 14

**254 · THE “NETWORKPOLICY = DNS” RULE**

<details>
<summary>Show notes</summary>

~~~~text
IF NETWORKPOLICY FAILS

Immediately think:

DNS blocked

TEST
     nslookup kubernetes.default
~~~~

[Source · page 61](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=61)

</details>


## Card 15

**255 · THE “SERVICE ISSUE = ENDPOINTS” RULE**

<details>
<summary>Show notes</summary>

~~~~text
If Service broken:

ALWAYS
     k get endpoints

BECAUSE

Most Service issues are:

selector mismatch
~~~~

[Source · page 61](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=61)

</details>


## Card 16

**256 · THE “INGRESS ISSUE = SERVICE ISSUE” RULE**

<details>
<summary>Show notes</summary>

~~~~text
HUGE LESSON

Most Ingress problems are actually:

backend Service problems

CHECK
     k get endpoints
~~~~

[Source · page 61](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=61)

</details>


## Card 17

**257 · THE “FORBIDDEN” RULE**

<details>
<summary>Show notes</summary>

~~~~text
If you see:

Forbidden

Think:

RBAC
Quota
PodSecurity

CHECK
     kubectl auth can-i

     k describe quota
~~~~

[Source · page 61](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=61)

</details>


## Card 18

**258 · THE “OOMKILLED” RULE**

<details>
<summary>Show notes</summary>

~~~~text
HUGE LESSON

OOMKilled = memory limit too low

FIX
      limits.memory
~~~~

[Source · page 61](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=61)

</details>


## Card 19

**259 · THE “PENDING” RULE**

<details>
<summary>Show notes</summary>

~~~~text
HUGE LESSON

Pending usually means:

scheduler problem

CHECK
      k describe pod

COMMON ROOT CAUSES

resources
PVC
taints
~~~~

[Source · page 62](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=62)

</details>


## Card 20

**260 · THE BIGGEST CKAD EXAM SECRET**

<details>
<summary>Show notes</summary>

~~~~text
The exam repeatedly tests:

same troubleshooting patterns

The strongest candidates develop:

instant reflexes

EXAMPLES

CrashLoopBackOff → logs --previous
No endpoints → selector mismatch
Pending → PVC/resources
Running not Ready → readiness
Connection refused → targetPort
Forbidden → RBAC/quota
Ingress 404 → host/path
NetworkPolicy fail → DNS

That reflex speed creates:

calmness
speed
passing score
~~~~

[Source · page 62](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=62)

</details>
