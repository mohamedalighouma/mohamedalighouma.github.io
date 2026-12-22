[← Study index](README.md) · [All cards](patterns.md)

# Service repairs

- [481 · “FIX THE BROKEN SERVICE”](#card-1)
- [482 · “FIX CRASHLOOPBACKOFF”](#card-2)
- [483 · “CREATE CONFIGMAP + CONSUME IT”](#card-3)
- [484 · “CREATE SECRET + CONSUME IT”](#card-4)
- [485 · “FIX READINESS PROBE”](#card-5)
- [486 · “FIX LIVENESS PROBE”](#card-6)
- [487 · “CREATE NETWORKPOLICY”](#card-7)
- [488 · “FIX INGRESS”](#card-8)
- [489 · “FIX RBAC”](#card-9)
- [490 · “FIX PVC PENDING”](#card-10)
- [491 · “CREATE MULTI-CONTAINER POD”](#card-11)
- [492 · “CREATE INITCONTAINER”](#card-12)
- [493 · “FIX IMAGEPULLBACKOFF”](#card-13)
- [494 · “CREATE SERVICEACCOUNT + RBAC”](#card-14)
- [495 · “FIX HPA”](#card-15)
- [496 · “ROLLING UPDATE + ROLLBACK”](#card-16)
- [497 · “DEBUG DNS”](#card-17)
- [498 · “FIX PENDING POD”](#card-18)
- [499 · “GENERATE YAML FAST”](#card-19)
- [500 · THE BIGGEST REAL CKAD SECRET](#card-20)

## Card 1

**481 · “FIX THE BROKEN SERVICE”**

<details>
<summary>Show notes</summary>

~~~~text
EXTREMELY common.

SYMPTOMS
          curl fails

timeout
no response

MOST COMMON CAUSES
          Cause                                               Frequency
          selector mismatch                                   VERY HIGH
          wrong targetPort                                    VERY HIGH
          Pods not Ready                                      HIGH

FAST FLOW
          k get svc
          k get endpoints
          k get pods --show-labels
          k describe svc

HUGE SECRET

Endpoints reveal truth instantly
~~~~

[Source · page 132](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=132)

</details>


## Card 2

**482 · “FIX CRASHLOOPBACKOFF”**

<details>
<summary>Show notes</summary>

~~~~text
One of the MOST common.

FAST FLOW
       k logs pod --previous
       k describe pod

MOST COMMON CAUSES
        Cause                          Frequency
        env var missing                VERY HIGH
        app startup failure            HIGH
        bad command/args               HIGH
        probe too aggressive           MEDIUM

HUGE RULE

--previous is mandatory
~~~~

[Source · page 132](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=132)

</details>


## Card 3

**483 · “CREATE CONFIGMAP + CONSUME IT”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

MOST COMMON TASKS
        Pattern                        Frequency
        env                            VERY HIGH
        envFrom                        HIGH
        mounted volume                 HIGH

HUGE TRAPS
        Trap                           Frequency
        wrong key                      VERY HIGH
        typo in ConfigMap name         HIGH
        indentation                    MEDIUM

VERIFY INSIDE POD

env
ls
cat
~~~~

[Source · page 133](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=133)

</details>


## Card 4

**484 · “CREATE SECRET + CONSUME IT”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE TRAPS
         Trap                      Frequency
         wrong key                 VERY HIGH
         secretName typo           HIGH
         env vs volume confusion   HIGH

VERIFY
        k exec pod -- env
        k exec pod -- ls
~~~~

[Source · page 133](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=133)

</details>


## Card 5

**485 · “FIX READINESS PROBE”**

<details>
<summary>Show notes</summary>

~~~~text
EXTREMELY common.

HUGE SYMPTOM

Running but 0/1 Ready

MOST COMMON CAUSES
         Cause                     Frequency
         wrong path                VERY HIGH
         wrong port                VERY HIGH
         app slow startup          HIGH

FAST FLOW
        k describe pod
        wget localhost
~~~~

[Source · page 134](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=134)

</details>


## Card 6

**486 · “FIX LIVENESS PROBE”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE SYMPTOM

restarts increasing

MOST COMMON CAUSES
         Cause                     Frequency
         initialDelay too low      VERY HIGH
         wrong endpoint            HIGH

HUGE FIX

initialDelaySeconds
~~~~

[Source · page 134](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=134)

</details>


## Card 7

**487 · “CREATE NETWORKPOLICY”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

MOST COMMON EXAM GOAL

Allow:

specific Pods only

HUGE TRAPS
         Trap                      Frequency
         wrong labels              VERY HIGH
         DNS blocked               HIGH
         wrong namespaceSelector   MEDIUM

VERIFY
         wget
         nslookup
~~~~

[Source · page 135](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=135)

</details>


## Card 8

**488 · “FIX INGRESS”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE SYMPTOMS
         Error                     Meaning
         404                       rule mismatch
         502                       backend issue
         503                       no endpoints

FAST FLOW
         k describe ingress
         k get svc
         k get endpoints

HUGE TRAP

Forgetting:
        curl -H "Host: ..."
~~~~

[Source · page 135](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=135)

</details>


## Card 9

**489 · “FIX RBAC”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE SYMPTOM

Forbidden

FAST FLOW
        kubectl auth can-i
        k describe role
        k describe rolebinding

MOST COMMON CAUSE

Wrong namespace.
~~~~

[Source · page 136](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=136)

</details>


## Card 10

**490 · “FIX PVC PENDING”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

FAST FLOW
        k get pvc
        k describe pvc
        k get sc

MOST COMMON CAUSES
         Cause                      Frequency
         no StorageClass            VERY HIGH
         access mode mismatch       HIGH
         capacity mismatch          HIGH
~~~~

[Source · page 136](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=136)

</details>


## Card 11

**491 · “CREATE MULTI-CONTAINER POD”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

MOST COMMON PATTERN

main app + sidecar

HUGE TRAPS
         Trap                         Frequency
         shared volume missing        VERY HIGH
         wrong container logs         HIGH

VERIFY
        k logs -c
~~~~

[Source · page 136](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=136)

</details>


## Card 12

**492 · “CREATE INITCONTAINER”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

MOST COMMON GOAL

prepare files before app starts

HUGE TRAP

Wrong shared volume.

VERIFY
        k describe pod
~~~~

[Source · page 137](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=137)

</details>


## Card 13

**493 · “FIX IMAGEPULLBACKOFF”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

FAST FLOW
        k describe pod

MOST COMMON CAUSES
         Cause                        Frequency
         image typo                   VERY HIGH
         wrong tag                    HIGH
         private registry auth        MEDIUM
~~~~

[Source · page 137](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=137)

</details>


## Card 14

**494 · “CREATE SERVICEACCOUNT + RBAC”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE FLOW
        k create sa

Role
RoleBinding
        kubectl auth can-i

HUGE TRAP

Wrong namespace binding.
~~~~

[Source · page 137](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=137)

</details>


## Card 15

**495 · “FIX HPA”**

<details>
<summary>Show notes</summary>

~~~~text
Appears sometimes.

HUGE REQUIREMENTS
         Requirement               Frequency
         metrics-server            VERY HIGH
         CPU requests              VERY HIGH

VERIFY
        k top pods
        k describe hpa
~~~~

[Source · page 138](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=138)

</details>


## Card 16

**496 · “ROLLING UPDATE + ROLLBACK”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

FLOW
        k set image
        k rollout status
        k rollout undo

HUGE TRAP

Pods unhealthy after rollout.
~~~~

[Source · page 138](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=138)

</details>


## Card 17

**497 · “DEBUG DNS”**

<details>
<summary>Show notes</summary>

~~~~text
More common than people expect.

FAST FLOW
        nslookup service

HUGE RULE

DNS issues can look like:

network issues
~~~~

[Source · page 138](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=138)

</details>


## Card 18

**498 · “FIX PENDING POD”**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

MOST COMMON CAUSES
          Cause                                                 Frequency
          insufficient CPU/memory                               VERY HIGH
          PVC issue                                             HIGH
          nodeSelector mismatch                                 HIGH
          taints                                                MEDIUM

FAST FLOW
          k describe pod
~~~~

[Source · page 139](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=139)

</details>


## Card 19

**499 · “GENERATE YAML FAST”**

<details>
<summary>Show notes</summary>

~~~~text
Extremely important.

HUGE EXAM ADVANTAGE
          --dry-run=client -o yaml

HUGE BENEFIT

Avoids:

typing
schema errors
indentation problems
~~~~

[Source · page 139](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=139)

</details>


## Card 20

**500 · THE BIGGEST REAL CKAD SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD tasks are NOT random.

They repeatedly test:

same Kubernetes failure patterns

The strongest candidates recognize:

symptom → probable cause → fastest verification → fastest fix

almost automatically.
~~~~

[Source · page 139](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=139)

</details>
