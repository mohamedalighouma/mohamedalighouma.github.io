[← Study index](README.md) · [All cards](patterns.md)

# Checking the final state

- [461 · THE GRADER DOES NOT CARE ABOUT BEAUTIFUL YAML](#card-1)
- [462 · THE GRADER CHECKS RESOURCE EXISTENCE](#card-2)
- [463 · THE GRADER CHECKS NAMES EXACTLY](#card-3)
- [464 · THE GRADER CHECKS NAMESPACE](#card-4)
- [465 · THE GRADER CHECKS FUNCTIONALITY](#card-5)
- [466 · THE GRADER CHECKS LABEL MATCHING](#card-6)
- [467 · THE GRADER CHECKS PORT CONNECTIVITY](#card-7)
- [468 · THE GRADER CHECKS PROBES](#card-8)
- [469 · THE GRADER CHECKS RBAC FUNCTIONALLY](#card-9)
- [470 · THE GRADER CHECKS NETWORKPOLICY BEHAVIOR](#card-10)
- [471 · THE GRADER CHECKS PVC BINDING](#card-11)
- [472 · THE GRADER CHECKS CONTAINER IMAGE](#card-12)
- [473 · THE GRADER CHECKS ENV VARIABLES](#card-13)
- [474 · THE GRADER CHECKS MOUNTED FILES](#card-14)
- [475 · THE GRADER CHECKS ROLLING UPDATES](#card-15)
- [476 · THE GRADER CHECKS MULTI-CONTAINER FUNCTIONALITY](#card-16)
- [477 · THE GRADER CHECKS DNS/NETWORKING](#card-17)
- [478 · THE GRADER CHECKS WHAT QUESTION ASKED](#card-18)
- [479 · THE GRADER REWARDS VERIFICATION](#card-19)
- [480 · THE BIGGEST CKAD GRADING SECRET](#card-20)

## Card 1

**461 · THE GRADER DOES NOT CARE ABOUT BEAUTIFUL YAML**

<details>
<summary>Show notes</summary>

~~~~text
Huge mindset shift.

The grader mainly checks:

Does it work?

NOT:

Did you write elegant manifests?

HUGE LESSON

Fast + functional beats:

perfect but unfinished
~~~~

[Source · page 124](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=124)

</details>


## Card 2

**462 · THE GRADER CHECKS RESOURCE EXISTENCE**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

EXAMPLES
       Resource                                      Checked

       Pod                                           exists/running

       Service                                       exists/routes

       ConfigMap                                     exists

       Secret                                        exists

       PVC                                           bound

HUGE RULE

If resource missing:

zero points
~~~~

[Source · page 124](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=124)

</details>


## Card 3

**463 · THE GRADER CHECKS NAMES EXACTLY**

<details>
<summary>Show notes</summary>

~~~~text
Massive exam trap.

HUGE RULE

Names must match:

EXACTLY

EXAMPLE

Required:

web-pod

You create:

webpod

RESULT

wrong answer

HUGE STRATEGY

Copy names directly from question.
~~~~

[Source · page 125](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=125)

</details>


## Card 4

**464 · THE GRADER CHECKS NAMESPACE**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RULE

Correct resource in wrong namespace:

still fails grading

ALWAYS VERIFY
kubectl config current-context

and:
k get pods -A
~~~~

[Source · page 125](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=125)

</details>


## Card 5

**465 · THE GRADER CHECKS FUNCTIONALITY**

<details>
<summary>Show notes</summary>

~~~~text
Not only creation.

EXAMPLES
         Task                     What grader checks

         Task                     What grader checks

         Service                  traffic works

         Probe                    health behaves correctly

         RBAC                     permissions work

         NetworkPolicy            traffic blocked/allowed

HUGE LESSON

Always TEST behavior.
~~~~

[Source · page 125](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=125)

</details>


## Card 6

**466 · THE GRADER CHECKS LABEL MATCHING**

<details>
<summary>Show notes</summary>

~~~~text
Very common hidden issue.

EXAMPLE

Service selector:

app: nginx

Pod labels:

app: web

RESULT
No endpoints.

HUGE RULE

Selectors must match EXACTLY.
~~~~

[Source · page 126](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=126)

</details>


## Card 7

**467 · THE GRADER CHECKS PORT CONNECTIVITY**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE TRAP

Wrong:

targetPort

RESULT

Service exists…

but traffic fails.

ALWAYS VERIFY
k get endpoints
~~~~

[Source · page 126](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=126)

</details>


## Card 8

**468 · THE GRADER CHECKS PROBES**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE LESSON

Pod can be:

Running but failing probes

RESULT

Service traffic broken.

CHECK
k describe pod
~~~~

[Source · page 127](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=127)

</details>


## Card 9

**469 · THE GRADER CHECKS RBAC FUNCTIONALLY**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RULE

Creating Role is NOT enough.

Permissions must actually work.

VERIFY
kubectl auth can-i
~~~~

[Source · page 127](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=127)

</details>


## Card 10

**470 · THE GRADER CHECKS NETWORKPOLICY BEHAVIOR**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE LESSON

Policy existence alone is insufficient.

Traffic behavior matters.

VERIFY
wget
nslookup
~~~~

[Source · page 127](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=127)

</details>


## Card 11

**471 · THE GRADER CHECKS PVC BINDING**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE RULE

PVC must be:

Bound

NOT:

Pending

VERIFY
k get pvc
~~~~

[Source · page 128](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=128)

</details>


## Card 12

**472 · THE GRADER CHECKS CONTAINER IMAGE**

<details>
<summary>Show notes</summary>

~~~~text
Very common trap.

HUGE RULE

Wrong image tag:

fails grading

VERIFY
k describe pod
~~~~

[Source · page 128](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=128)

</details>


## Card 13

**473 · THE GRADER CHECKS ENV VARIABLES**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE TRAPS
        Issue                        Frequency

        wrong key                    HIGH

       wrong Secret                                 HIGH

       typo                                         HIGH

VERIFY INSIDE POD
k exec pod -- env
~~~~

[Source · page 128](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=128)

</details>


## Card 14

**474 · THE GRADER CHECKS MOUNTED FILES**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RULE

Mount existence matters.

VERIFY
k exec pod -- ls
k exec pod -- cat
~~~~

[Source · page 129](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=129)

</details>


## Card 15

**475 · THE GRADER CHECKS ROLLING UPDATES**

<details>
<summary>Show notes</summary>

~~~~text
Deployment behavior matters.

VERIFY
k rollout status deployment/app

HUGE LESSON

Deployment object existing alone is insufficient.
~~~~

[Source · page 129](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=129)

</details>


## Card 16

**476 · THE GRADER CHECKS MULTI-CONTAINER FUNCTIONALITY**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE TRAPS
       Trap                                         Frequency

       sidecar not running                          HIGH

       wrong shared volume                          HIGH

VERIFY

k describe pod
k logs -c
~~~~

[Source · page 129](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=129)

</details>


## Card 17

**477 · THE GRADER CHECKS DNS/NETWORKING**

<details>
<summary>Show notes</summary>

~~~~text
Especially with:

Services
Ingress
NetworkPolicy

VERIFY
nslookup
wget
curl
~~~~

[Source · page 130](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=130)

</details>


## Card 18

**478 · THE GRADER CHECKS WHAT QUESTION ASKED**

<details>
<summary>Show notes</summary>

~~~~text
Huge psychological trap.

BAD STRATEGY

Over-engineering.

EXAMPLE

Question asks:

Create Pod

Candidate creates:

Deployment + Service + Ingress

HUGE LESSON

Do ONLY what asked.
~~~~

[Source · page 130](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=130)

</details>


## Card 19

**479 · THE GRADER REWARDS VERIFICATION**

<details>
<summary>Show notes</summary>

~~~~text
The best candidates constantly verify:

resource
behavior
connectivity
permissions

HUGE BENEFIT

Catches silent failures early.
~~~~

[Source · page 130](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=130)

</details>


## Card 20

**480 · THE BIGGEST CKAD GRADING SECRET**

<details>
<summary>Show notes</summary>

~~~~text
The exam rewards:

working Kubernetes behavior

NOT:

beautiful theory

The strongest candidates focus on:

fast functional correctness

That creates:

higher scores
less wasted time
better reliability
~~~~

[Source · page 131](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=131)

</details>
