[← Study index](README.md) · [All cards](patterns.md)

# YAML navigation

- [421 · READING TOO MUCH YAML](#card-1)
- [422 · WRITING YAML FROM SCRATCH](#card-2)
- [423 · RANDOM DEBUGGING](#card-3)
- [424 · IGNORING EVENTS](#card-4)
- [425 · DEBUGGING WITHOUT `--previous`](#card-5)
- [426 · TRUSTING “RUNNING”](#card-6)
- [427 · FORGETTING ENDPOINTS](#card-7)
- [428 · OVER-DEBUGGING OBVIOUS ISSUES](#card-8)
- [429 · WAITING TOO LONG ON ONE QUESTION](#card-9)
- [430 · NOT VERIFYING AFTER FIXES](#card-10)
- [431 · MANUAL TYPING EVERYWHERE](#card-11)
- [432 · NOT USING IMPERATIVE COMMANDS](#card-12)
- [433 · MEMORIZING EVERYTHING](#card-13)
- [434 · JUMPING BETWEEN CONTEXTS MENTALLY](#card-14)
- [435 · PANIC DEBUGGING](#card-15)
- [436 · CHANGING TOO MANY VARIABLES](#card-16)
- [437 · NOT TESTING INSIDE THE POD](#card-17)
- [438 · NOT USING TEMP DEBUG PODS](#card-18)
- [439 · FORGETTING THE EXAM IS PATTERN-BASED](#card-19)
- [440 · THE BIGGEST CKAD TIME SECRET](#card-20)

## Card 1

**421 · READING TOO MUCH YAML**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST time killers.

BAD STRATEGY

Read every line

Analyze everything

ELITE STRATEGY

Find ONLY:

labels

ports

env

probes

resources

volumes

HUGE BENEFIT

Lower cognitive overload.
~~~~

[Source · page 107](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=107)

</details>


## Card 2

**422 · WRITING YAML FROM SCRATCH**

<details>
<summary>Show notes</summary>

~~~~text
Huge mistake.

BAD

starting with empty file

BETTER

k run nginx --image=nginx --dry-run=client -o yaml

HUGE BENEFITS

Avoid:

schema mistakes

indentation issues

apiVersion mistakes
~~~~

[Source · page 107](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=107)

</details>


## Card 3

**423 · RANDOM DEBUGGING**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

BAD FLOW

logs → ingress → PVC → RBAC → pod → service

Random chaos.

BETTER

Use repeatable flows.

EXAMPLE

k get pods

k describe pod

k logs

k logs --previous
~~~~

[Source · page 108](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=108)

</details>


## Card 4

**424 · IGNORING EVENTS**

<details>
<summary>Show notes</summary>

~~~~text
Massive mistake.

HUGE RULE

Events often reveal:

exact root cause

ALWAYS CHECK

k describe pod

LOOK FOR

Events:
~~~~

[Source · page 108](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=108)

</details>


## Card 5

**425 · DEBUGGING WITHOUT `--previous`**

<details>
<summary>Show notes</summary>

~~~~text
One of the MOST common mistakes.

WRONG

k logs pod

RIGHT

k logs pod --previous

when Pod restarted.

HUGE LESSON

Crash info may already be gone.
~~~~

[Source · page 109](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=109)

</details>


## Card 6

**426 · TRUSTING “RUNNING”**

<details>
<summary>Show notes</summary>

~~~~text
Very dangerous trap.

HUGE RULE

Running ≠ healthy

ALWAYS CHECK

READY

COMMAND

k get pods
~~~~

[Source · page 109](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=109)

</details>


## Card 7

**427 · FORGETTING ENDPOINTS**

<details>
<summary>Show notes</summary>

~~~~text
One of the strongest exam habits.

HUGE RULE

No endpoints = Service broken

ALWAYS CHECK

k get endpoints
~~~~

[Source · page 110](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=110)

</details>


## Card 8

**428 · OVER-DEBUGGING OBVIOUS ISSUES**

<details>
<summary>Show notes</summary>

~~~~text
Massive time killer.

EXAMPLE

30 minutes debugging:

selector typo

HUGE LESSON

Most exam issues are:

small mismatches
~~~~

[Source · page 110](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=110)

</details>


## Card 9

**429 · WAITING TOO LONG ON ONE QUESTION**

<details>
<summary>Show notes</summary>

~~~~text
Huge score killer.

HUGE RULE

If stuck:

move on

WHY?

One hard task can destroy:

multiple easy tasks
~~~~

[Source · page 110](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=110)

</details>


## Card 10

**430 · NOT VERIFYING AFTER FIXES**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE RULE

Never assume fix worked.

ALWAYS VERIFY

k get

k describe

k logs
~~~~

[Source · page 111](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=111)

</details>


## Card 11

**431 · MANUAL TYPING EVERYWHERE**

<details>
<summary>Show notes</summary>

~~~~text
Hidden time loss.

USE
            Technique            Benefit

            TAB                  speed

            copy/paste           accuracy

            aliases              faster commands

HUGE LESSON

Typos cost massive time.
~~~~

[Source · page 111](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=111)

</details>


## Card 12

**432 · NOT USING IMPERATIVE COMMANDS**

<details>
<summary>Show notes</summary>

~~~~text
Very common beginner mistake.

HUGE SPEED ADVANTAGE

k create deployment

k expose

k scale

k set image

HUGE BENEFIT

Less YAML writing.
~~~~

[Source · page 112](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=112)

</details>


## Card 13

**433 · MEMORIZING EVERYTHING**

<details>
<summary>Show notes</summary>

~~~~text
Massive mental overload trap.

ELITE STRATEGY

Use:

kubectl explain

HUGE BENEFIT

Less memory pressure.
~~~~

[Source · page 112](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=112)

</details>


## Card 14

**434 · JUMPING BETWEEN CONTEXTS MENTALLY**

<details>
<summary>Show notes</summary>

~~~~text
Huge ADHD overload source.

BAD

networking → RBAC → storage → ingress

rapidly.

BETTER

Stay inside ONE debug flow.
~~~~

[Source · page 112](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=112)

</details>


## Card 15

**435 · PANIC DEBUGGING**

<details>
<summary>Show notes</summary>

~~~~text
Very dangerous.

SYMPTOMS

typing randomly

forgetting commands

changing many things at once

ELITE STRATEGY

Slow down for:

30 seconds

then restart systematic flow.
~~~~

[Source · page 113](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=113)

</details>


## Card 16

**436 · CHANGING TOO MANY VARIABLES**

<details>
<summary>Show notes</summary>

~~~~text
Huge mistake.

BAD

Modify:

ports

labels

resources

probes

env

all together.

BETTER

Change ONE thing.

Verify.
~~~~

[Source · page 113](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=113)

</details>


## Card 17

**437 · NOT TESTING INSIDE THE POD**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE BENEFIT

Real visibility.

USE

k exec -it pod -- sh

TEST
          Thing                              Command

          DNS                                nslookup

          HTTP                               wget

          env                                env

          files                              ls/cat
~~~~

[Source · page 114](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=114)

</details>


## Card 18

**438 · NOT USING TEMP DEBUG PODS**

<details>
<summary>Show notes</summary>

~~~~text
Huge missed opportunity.

USE

k run debug --rm -it --image=busybox -- sh

PERFECT FOR

network testing

DNS testing

service testing
~~~~

[Source · page 114](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=114)

</details>


## Card 19

**439 · FORGETTING THE EXAM IS PATTERN-BASED**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE REALITY

CKAD repeats:

same failure patterns constantly

EXAMPLES
        Symptom                                 Likely issue

        No endpoints                            selector

        CrashLoopBackOff                        logs

        Pending                                 PVC/resources

        Forbidden                               RBAC/quota

        404 ingress                             host/path
~~~~

[Source · page 114](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=114)

</details>


## Card 20

**440 · THE BIGGEST CKAD TIME SECRET**

<details>
<summary>Show notes</summary>

~~~~text
The strongest candidates are NOT necessarily:

the best Kubernetes experts

They are the candidates who:

waste the least time

That creates:

speed

calmness

high score
~~~~

[Source · page 115](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=115)

</details>
