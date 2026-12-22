[← Study index](README.md) · [All cards](patterns.md)

# Fast status checks

- [441 · SEE POD STATUS FAST](#card-1)
- [442 · SEE MORE DETAILS FAST](#card-2)
- [443 · SEE LABELS FAST](#card-3)
- [444 · DESCRIBE EVERYTHING](#card-4)
- [445 · LOGS FIRST](#card-5)
- [446 · CHECK ENDPOINTS AUTOMATICALLY](#card-6)
- [447 · EXEC INTO POD AUTOMATICALLY](#card-7)
- [448 · TEST DNS AUTOMATICALLY](#card-8)
- [449 · TEST CONNECTIVITY AUTOMATICALLY](#card-9)
- [450 · VERIFY RBAC AUTOMATICALLY](#card-10)
- [451 · GENERATE YAML AUTOMATICALLY](#card-11)
- [452 · USE `kubectl explain` AUTOMATICALLY](#card-12)
- [453 · CHECK EVENTS AUTOMATICALLY](#card-13)
- [454 · CHECK PVC FAST](#card-14)
- [455 · CHECK DEPLOYMENT FAST](#card-15)
- [456 · TEST CRONJOBS FAST](#card-16)
- [457 · CREATE DEBUG POD FAST](#card-17)
- [458 · SWITCH CONTEXT FAST](#card-18)
- [459 · VERIFY AFTER EVERY TASK](#card-19)
- [460 · THE BIGGEST CKAD COMMAND SECRET](#card-20)

## Card 1

**441 · SEE POD STATUS FAST**

<details>
<summary>Show notes</summary>

~~~~text
One of the MOST repeated commands.

COMMAND

k get pods

INSTANT INFORMATION
         Column                                Meaning

         STATUS                                lifecycle

         READY                                 health

         RESTARTS                              crash history

HUGE RULE

READY matters more than STATUS
~~~~

[Source · page 116](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=116)

</details>


## Card 2

**442 · SEE MORE DETAILS FAST**

<details>
<summary>Show notes</summary>

~~~~text
COMMAND

k get pods -o wide

HUGE BENEFITS

See:

node

IP

scheduling

VERY USEFUL FOR

network debugging
~~~~

[Source · page 116](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=116)

</details>


## Card 3

**443 · SEE LABELS FAST**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

COMMAND

k get pods --show-labels

HUGE USE CASES
        Topic               Why

        Services            selectors

        NetworkPolicies     pod matching

        Deployments         labels
~~~~

[Source · page 117](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=117)

</details>


## Card 4

**444 · DESCRIBE EVERYTHING**

<details>
<summary>Show notes</summary>

~~~~text
The king debugging habit.

COMMANDS

k describe pod

k describe svc

k describe ingress

HUGE RULE

Events often reveal:

exact root cause
~~~~

[Source · page 117](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=117)

</details>


## Card 5

**445 · LOGS FIRST**

<details>
<summary>Show notes</summary>

~~~~text
Very important reflex.

COMMAND

k logs pod

IF RESTARTS EXIST

Immediately:

k logs pod --previous

HUGE LESSON

Crash info may only exist there.
~~~~

[Source · page 118](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=118)

</details>


## Card 6

**446 · CHECK ENDPOINTS AUTOMATICALLY**

<details>
<summary>Show notes</summary>

~~~~text
Strongest networking reflex.

COMMAND

k get endpoints

HUGE RULE

No endpoints = broken Service routing
~~~~

[Source · page 118](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=118)

</details>


## Card 7

**447 · EXEC INTO POD AUTOMATICALLY**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

COMMAND

k exec -it pod -- sh

USE FOR
        Test                      Command

        env vars                  env

        DNS                       nslookup

        HTTP                      wget

        files                     ls/cat
~~~~

[Source · page 118](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=118)

</details>


## Card 8

**448 · TEST DNS AUTOMATICALLY**

<details>
<summary>Show notes</summary>

~~~~text
Very powerful habit.

COMMAND

nslookup kubernetes.default

HUGE RULE

DNS failure breaks MANY things.
~~~~

[Source · page 119](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=119)

</details>


## Card 9

**449 · TEST CONNECTIVITY AUTOMATICALLY**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

COMMAND

wget -qO- service-name

HUGE DIFFERENCE
        Result                    Meaning

        timeout                   connectivity

        refused                   app/port

        DNS fail                  resolution
~~~~

[Source · page 119](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=119)

</details>


## Card 10

**450 · VERIFY RBAC AUTOMATICALLY**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

COMMAND

kubectl auth can-i

EXAMPLE

kubectl auth can-i get pods --as system:serviceaccount:dev:app

HUGE BENEFIT

Immediate permission verification.
~~~~

[Source · page 119](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=119)

</details>


## Card 11

**451 · GENERATE YAML AUTOMATICALLY**

<details>
<summary>Show notes</summary>

~~~~text
Massive exam speed advantage.

COMMAND

k run nginx --image=nginx --dry-run=client -o yaml

HUGE BENEFITS

Avoid:

schema errors

indentation issues

apiVersion mistakes
~~~~

[Source · page 120](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=120)

</details>


## Card 12

**452 · USE `kubectl explain` AUTOMATICALLY**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

COMMANDS

kubectl explain pod.spec

kubectl explain pod.spec.volumes

kubectl explain pod.spec.containers

HUGE BENEFIT

Less memorization pressure.
~~~~

[Source · page 120](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=120)

</details>


## Card 13

**453 · CHECK EVENTS AUTOMATICALLY**

<details>
<summary>Show notes</summary>

~~~~text
Very underrated reflex.

COMMAND

k get events --sort-by=.metadata.creationTimestamp

GREAT FOR
         Issue                                       Example

         scheduling                                  insufficient CPU

         image pull                                  auth issue

         probes                                      failures
~~~~

[Source · page 121](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=121)

</details>


## Card 14

**454 · CHECK PVC FAST**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

COMMANDS

k get pvc

k describe pvc

HUGE RULE

PVC Pending often blocks Pods.
~~~~

[Source · page 121](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=121)

</details>


## Card 15

**455 · CHECK DEPLOYMENT FAST**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

COMMANDS

k rollout status deployment/app

k get rs

HUGE BENEFIT

Fast rollout visibility.
~~~~

[Source · page 121](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=121)

</details>


## Card 16

**456 · TEST CRONJOBS FAST**

<details>
<summary>Show notes</summary>

~~~~text
Huge time saver.

COMMAND

kubectl create job --from=cronjob/app test

HUGE RULE

Never wait for schedule.
~~~~

[Source · page 122](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=122)

</details>


## Card 17

**457 · CREATE DEBUG POD FAST**

<details>
<summary>Show notes</summary>

~~~~text
Very important networking tool.

COMMAND

k run debug --rm -it --image=busybox -- sh

PERFECT FOR

DNS tests

network tests

Service tests
~~~~

[Source · page 122](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=122)

</details>


## Card 18

**458 · SWITCH CONTEXT FAST**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

COMMANDS

kubectl config current-context

kubectl config use-context

HUGE RULE

Wrong context:

zero points
~~~~

[Source · page 122](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=122)

</details>


## Card 19

**459 · VERIFY AFTER EVERY TASK**

<details>
<summary>Show notes</summary>

~~~~text
Strongest exam habit.

MINIMUM CHECKS

k get

k describe

k logs

HUGE LESSON

Verification creates points.
~~~~

[Source · page 123](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=123)

</details>


## Card 20

**460 · THE BIGGEST CKAD COMMAND SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Top candidates do NOT constantly think:

“What command should I use?”

Instead they build:

automatic kubectl reflexes

That creates:

speed

focus

lower stress

high performance
~~~~

[Source · page 123](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=123)

</details>
