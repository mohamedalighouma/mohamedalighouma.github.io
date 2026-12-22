[← Study index](README.md) · [All cards](patterns.md)

# Focus and recall

- [521 · NEVER HOLD TOO MANY THINGS IN MEMORY](#card-1)
- [522 · COPY-PASTE EVERYTHING IMPORTANT](#card-2)
- [523 · USE A FIXED DEBUGGING ORDER](#card-3)
- [524 · KEEP COMMAND PATTERNS IDENTICAL](#card-4)
- [525 · REDUCE DECISION FATIGUE](#card-5)
- [526 · USE VISUAL PATTERNS](#card-6)
- [527 · NEVER OVER-READ THE QUESTION](#card-7)
- [528 · VERIFY CONSTANTLY](#card-8)
- [529 · AVOID “PERFECTION MODE”](#card-9)
- [530 · USE IMPERATIVE COMMANDS AGGRESSIVELY](#card-10)
- [531 · LIMIT CONTEXT SWITCHING](#card-11)
- [532 · USE MINI-WINS](#card-12)
- [533 · DO NOT PANIC ON HARD QUESTIONS](#card-13)
- [534 · KEEP TERMINAL OUTPUT CLEAN](#card-14)
- [535 · USE SHORT COMMANDS](#card-15)
- [536 · TRUST REPETITION](#card-16)
- [537 · USE “CHECKPOINT THINKING”](#card-17)
- [538 · NEVER DEBUG BLINDLY](#card-18)
- [539 · THINK IN “SYMPTOM → ROOT CAUSE”](#card-19)
- [540 · THE BIGGEST ADHD CKAD SECRET](#card-20)

## Card 1

**521 · NEVER HOLD TOO MANY THINGS IN MEMORY**

<details>
<summary>Show notes</summary>

~~~~text
Massive ADHD trap.

BAD
Trying to remember:

ports
labels
resource names
paths

all mentally.

ELITE STRATEGY
Keep:

terminal
question
verification

visible at all times.

HUGE BENEFIT
Less working-memory overload.
~~~~

[Source · page 148](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=148)

</details>


## Card 2

**522 · COPY-PASTE EVERYTHING IMPORTANT**

<details>
<summary>Show notes</summary>

~~~~text
Very strong exam habit.

COPY
              Thing                           Why
              Pod names                       avoid typos

          labels                     exact matching
          namespaces                 grading safety
          image tags                 avoid version mistakes

HUGE LESSON
Typing errors create:

invisible failures
~~~~

[Source · page 148](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=148)

</details>


## Card 3

**523 · USE A FIXED DEBUGGING ORDER**

<details>
<summary>Show notes</summary>

~~~~text
Critical ADHD strategy.

BAD
Random jumping.

GOOD
Always:
          k get
          k describe
          k logs

HUGE BENEFIT
Lower mental chaos.
~~~~

[Source · page 149](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=149)

</details>


## Card 4

**524 · KEEP COMMAND PATTERNS IDENTICAL**

<details>
<summary>Show notes</summary>

~~~~text
Very powerful.

EXAMPLE
Always debug networking with:
          k get svc
          k get endpoints
          k get pods --show-labels

HUGE BENEFIT
Commands become:

automatic
~~~~

[Source · page 149](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=149)

</details>


## Card 5

**525 · REDUCE DECISION FATIGUE**

<details>
<summary>Show notes</summary>

~~~~text
Massive hidden exam killer.

BAD
Constantly asking:

“What should I do now?”

BETTER
Predefined flows.

EXAMPLE
            Problem                 Automatic flow
            CrashLoopBackOff        logs --previous
            Service broken          endpoints
            Pending                 describe pod
            Forbidden               auth can-i
~~~~

[Source · page 149](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=149)

</details>


## Card 6

**526 · USE VISUAL PATTERNS**

<details>
<summary>Show notes</summary>

~~~~text
Very important for ADHD.

STRONG CANDIDATES RECOGNIZE:
env:
volumeMounts:
resources:
readinessProbe:

visually.

HUGE BENEFIT
Less reading.
~~~~

[Source · page 150](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=150)

</details>


## Card 7

**527 · NEVER OVER-READ THE QUESTION**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RULE
Find ONLY:

resource type
name
namespace
required behavior

HUGE DANGER
Over-analysis wastes focus.
~~~~

[Source · page 150](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=150)

</details>


## Card 8

**528 · VERIFY CONSTANTLY**

<details>
<summary>Show notes</summary>

~~~~text
ADHD brains benefit massively from feedback loops.

AFTER EVERY TASK
        k get
        k describe

HUGE BENEFIT
Immediate correction.
~~~~

[Source · page 151](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=151)

</details>


## Card 9

**529 · AVOID “PERFECTION MODE”**

<details>
<summary>Show notes</summary>

~~~~text
Huge hidden danger.

BAD
Trying to make:

beautiful YAML

GOOD
Focus on:

functional Kubernetes behavior
~~~~

[Source · page 151](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=151)

</details>


## Card 10

**530 · USE IMPERATIVE COMMANDS AGGRESSIVELY**

<details>
<summary>Show notes</summary>

~~~~text
Massive ADHD advantage.

EXAMPLES
        k create deployment
        k expose
        k scale
        k set image

HUGE BENEFIT
Less YAML editing.
~~~~

[Source · page 151](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=151)

</details>


## Card 11

**531 · LIMIT CONTEXT SWITCHING**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

BAD
RBAC → ingress → storage → probes

rapidly.

BETTER
Finish ONE flow completely.

HUGE BENEFIT
Lower mental fragmentation.
~~~~

[Source · page 151](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=151)

</details>


## Card 12

**532 · USE MINI-WINS**

<details>
<summary>Show notes</summary>

~~~~text
Very effective psychologically.

EXAMPLE
After each solved task:

mentally reset

HUGE BENEFIT
Prevents spiral stress.
~~~~

[Source · page 152](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=152)

</details>


## Card 13

**533 · DO NOT PANIC ON HARD QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

HUGE RULE
Some questions are intentionally:

time traps

ELITE STRATEGY
Skip quickly.

Return later.

HUGE BENEFIT
Protects easy points.
~~~~

[Source · page 152](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=152)

</details>


## Card 14

**534 · KEEP TERMINAL OUTPUT CLEAN**

<details>
<summary>Show notes</summary>

~~~~text
Underrated ADHD optimization.

USE
         clear

often.

HUGE BENEFIT
Less visual overload.
~~~~

[Source · page 153](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=153)

</details>


## Card 15

**535 · USE SHORT COMMANDS**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

EXAMPLES
k
         kgp
         kgs

HUGE BENEFIT
Less typing fatigue.
~~~~

[Source · page 153](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=153)

</details>


## Card 16

**536 · TRUST REPETITION**

<details>
<summary>Show notes</summary>

~~~~text
Huge mental advantage.

REALITY
CKAD repeats:

same patterns constantly

HUGE BENEFIT
Recognition becomes automatic.
~~~~

[Source · page 153](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=153)

</details>


## Card 17

**537 · USE “CHECKPOINT THINKING”**

<details>
<summary>Show notes</summary>

~~~~text
Very powerful.

ASK

What EXACTLY is broken?

before changing anything.

HUGE BENEFIT
Prevents random edits.
~~~~

[Source · page 153](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=153)

</details>


## Card 18

**538 · NEVER DEBUG BLINDLY**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

ALWAYS VERIFY FIRST
            k describe
            k logs
            k get endpoints

HUGE BENEFIT
Evidence-based debugging.
~~~~

[Source · page 154](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=154)

</details>


## Card 19

**539 · THINK IN “SYMPTOM → ROOT CAUSE”**

<details>
<summary>Show notes</summary>

~~~~text
Elite mindset.

EXAMPLES
            Symptom                                 Most likely cause
            no endpoints                            selector
            CrashLoopBackOff                        app/env
            Pending                                 resources/PVC
            Forbidden                               RBAC
            404 ingress                             host/path
~~~~

[Source · page 154](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=154)

</details>


## Card 20

**540 · THE BIGGEST ADHD CKAD SECRET**

<details>
<summary>Show notes</summary>

~~~~text
The strongest ADHD-friendly CKAD strategy is NOT:

trying harder

It is:

reducing cognitive friction

through:

repeatable flows
visual patterns
automatic habits
fast verification
lower mental load
~~~~

[Source · page 154](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=154)

</details>
