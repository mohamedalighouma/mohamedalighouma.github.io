[← Study index](README.md) · [All cards](patterns.md)

# Deployment rollouts

- [581 · DEPLOYMENT = DESIRED STATE ENGINE](#card-1)
- [582 · REPLICASET RELATIONSHIP](#card-2)
- [583 · FAST DEPLOYMENT CREATION](#card-3)
- [584 · FAST SCALING](#card-4)
- [585 · FAST IMAGE UPDATE](#card-5)
- [586 · ROLLOUT STATUS](#card-6)
- [587 · ROLLBACK COMMAND](#card-7)
- [588 · ROLLOUT HISTORY](#card-8)
- [589 · SPECIFIC REVISION ROLLBACK](#card-9)
- [590 · ROLLING UPDATE STRATEGY](#card-10)
- [591 · READINESS PROBES CONTROL ROLLOUTS](#card-11)
- [592 · DEPLOYMENT DEBUG FLOW](#card-12)
- [593 · IMAGEPULLBACKOFF DURING ROLLOUT](#card-13)
- [594 · CRASHLOOPBACKOFF DURING ROLLOUT](#card-14)
- [595 · ZERO-DOWNTIME SECRET](#card-15)
- [596 · `kubectl rollout pause`](#card-16)
- [597 · WATCHING PODS LIVE](#card-17)
- [598 · DEPLOYMENT LABELS ARE CRITICAL](#card-18)
- [599 · FASTEST SAFE ROLLOUT FLOW](#card-19)
- [600 · THE BIGGEST DEPLOYMENT SECRET](#card-20)

## Card 1

**581 · DEPLOYMENT = DESIRED STATE ENGINE**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE IDEA
You declare:

desired state

Kubernetes continuously tries to enforce it.

EXAMPLE
           replicas: 3

means:

Kubernetes constantly tries to keep 3 Pods alive
~~~~

[Source · page 169](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=169)

</details>


## Card 2

**582 · REPLICASET RELATIONSHIP**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RULE
Deployment manages:

ReplicaSets

ReplicaSets manage:

Pods

VERY IMPORTANT COMMAND
           k get rs

HUGE BENEFIT
Shows rollout history.
~~~~

[Source · page 169](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=169)

</details>


## Card 3

**583 · FAST DEPLOYMENT CREATION**

<details>
<summary>Show notes</summary>

~~~~text
Extremely important.

COMMAND
        k create deployment web \

--image=nginx

HUGE BENEFIT
Faster than YAML.
~~~~

[Source · page 170](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=170)

</details>


## Card 4

**584 · FAST SCALING**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

COMMAND
        k scale deployment web \

--replicas=5

HUGE LESSON
Scaling Deployment changes ReplicaSet size automatically.
~~~~

[Source · page 170](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=170)

</details>


## Card 5

**585 · FAST IMAGE UPDATE**

<details>
<summary>Show notes</summary>

~~~~text
One of the MOST important rollout commands.

COMMAND
        k set image deployment/web \

nginx=nginx:1.25

HUGE BENEFIT
No YAML editing required.
~~~~

[Source · page 170](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=170)

</details>


## Card 6

**586 · ROLLOUT STATUS**

<details>
<summary>Show notes</summary>

~~~~text
Critical command.

COMMAND
        k rollout status deployment/web

HUGE BENEFIT
Tracks update progress live.

HUGE SYMPTOMS
hangs forever = Pods unhealthy
waiting = probes failing
~~~~

[Source · page 170](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=170)

</details>


## Card 7

**587 · ROLLBACK COMMAND**

<details>
<summary>Show notes</summary>

~~~~text
Extremely important.

COMMAND
        k rollout undo deployment/web

HUGE LESSON
Rollback is often:

faster than debugging
~~~~

[Source · page 171](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=171)

</details>


## Card 8

**588 · ROLLOUT HISTORY**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

COMMAND
        k rollout history deployment/web

HUGE BENEFIT
See revisions quickly.
~~~~

[Source · page 171](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=171)

</details>


## Card 9

**589 · SPECIFIC REVISION ROLLBACK**

<details>
<summary>Show notes</summary>

~~~~text
Less common but important.

COMMAND
        k rollout undo deployment/web \

--to-revision=2

HUGE BENEFIT
Precise recovery.
~~~~

[Source · page 171](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=171)

</details>


## Card 10

**590 · ROLLING UPDATE STRATEGY**

<details>
<summary>Show notes</summary>

~~~~text
Very important concept.

DEFAULT STRATEGY
RollingUpdate

HUGE BENEFIT
No downtime updates.

TWO IMPORTANT VALUES
          maxUnavailable = Pods allowed down
          maxSurge = extra Pods allowed
~~~~

[Source · page 171](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=171)

</details>


## Card 11

**591 · READINESS PROBES CONTROL ROLLOUTS**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE RULE
Deployment waits for:

Ready Pods

before continuing rollout.

HUGE RESULT
Broken readiness probe can:

freeze rollout
~~~~

[Source · page 172](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=172)

</details>


## Card 12

**592 · DEPLOYMENT DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

FLOW
          k rollout status deployment/web
          k describe deployment web
          k get rs
          k get pods

HUGE BENEFIT
Full rollout visibility.
~~~~

[Source · page 172](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=172)

</details>


## Card 13

**593 · IMAGEPULLBACKOFF DURING ROLLOUT**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE SYMPTOM
Rollout hangs.

CHECK
          k describe pod

MOST COMMON CAUSES

wrong image tag = VERY HIGH
image typo = HIGH
~~~~

[Source · page 172](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=172)

</details>


## Card 14

**594 · CRASHLOOPBACKOFF DURING ROLLOUT**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE SYMPTOM
New Pods fail repeatedly.

FAST FLOW
        k logs pod --previous

MOST COMMON CAUSES
env vars missing = VERY HIGH
config mismatch = HIGH
~~~~

[Source · page 173](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=173)

</details>


## Card 15

**595 · ZERO-DOWNTIME SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RULE
Kubernetes avoids traffic to Pods failing:

readiness probes

HUGE RESULT
Correct readiness probes enable:

safe rolling updates
~~~~

[Source · page 173](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=173)

</details>


## Card 16

**596 · `kubectl rollout pause`**

<details>
<summary>Show notes</summary>

~~~~text
Less common but powerful.

COMMAND
        k rollout pause deployment/web

HUGE BENEFIT
Freeze rollout safely.

RESUME
        k rollout resume deployment/web
~~~~

[Source · page 173](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=173)

</details>


## Card 17

**597 · WATCHING PODS LIVE**

<details>
<summary>Show notes</summary>

~~~~text
Very useful during updates.

COMMAND
         k get pods -w

HUGE BENEFIT
Observe rollout behavior live.
~~~~

[Source · page 174](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=174)

</details>


## Card 18

**598 · DEPLOYMENT LABELS ARE CRITICAL**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RULE
Deployment selectors must match Pod labels.

HUGE RESULT
Mismatch can break:

ReplicaSet ownership
~~~~

[Source · page 174](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=174)

</details>


## Card 19

**599 · FASTEST SAFE ROLLOUT FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Elite habit.

FLOW
         k set image
         k rollout status
         k get pods
         k logs

HUGE BENEFIT
Fast verification + fast rollback if needed.
~~~~

[Source · page 174](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=174)

</details>


## Card 20

**600 · THE BIGGEST DEPLOYMENT SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Strong CKAD candidates understand that Deployments are NOT:

just “containers running”

They are:

continuous reconciliation systems

where:

probes
ReplicaSets
selectors

images
rollouts

all interact together.
~~~~

[Source · page 174](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=174)

</details>
