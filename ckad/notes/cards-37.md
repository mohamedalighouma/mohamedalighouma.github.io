[← Study index](README.md) · [All cards](patterns.md)

# Imperative commands

- [721 · IMPERATIVE COMMANDS SAVE THE EXAM](#card-1)
- [722 · THE MOST IMPORTANT CKAD VARIABLE](#card-2)
- [723 · THE `k` ALIAS](#card-3)
- [724 · FAST YAML GENERATION FLOW](#card-4)
- [725 · `kubectl explain` IS A SUPERPOWER](#card-5)
- [726 · `--recursive` TRICK](#card-6)
- [727 · TAB COMPLETION SAVES HUGE TIME](#card-7)
- [728 · COPY/PASTE RESOURCE NAMES](#card-8)
- [729 · ALWAYS VERIFY IMMEDIATELY](#card-9)
- [730 · THE 8-MINUTE RULE](#card-10)
- [731 · `describe` IS YOUR BEST FRIEND](#card-11)
- [732 · EVENTS SOLVE MOST PROBLEMS](#card-12)
- [733 · `--previous` SAVES CRASHLOOPS](#card-13)
- [734 · FAST DEBUG POD](#card-14)
- [735 · ENDPOINTS REVEAL SERVICE TRUTH](#card-15)
- [736 · ALWAYS CHECK LABELS](#card-16)
- [737 · `watch` MINDSET](#card-17)
- [738 · FASTEST EXAM DEBUG FLOW](#card-18)
- [739 · BIGGEST TIME-WASTING MISTAKES](#card-19)
- [740 · THE BIGGEST CKAD SPEED SECRET](#card-20)

## Card 1

**721 · IMPERATIVE COMMANDS SAVE THE EXAM**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST truths.

HUGE REALITY
Writing YAML from scratch is:
too slow
for many CKAD questions.

HUGE WIN
Use imperative commands FIRST.
~~~~

[Source · page 200](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=200)

</details>


## Card 2

**722 · THE MOST IMPORTANT CKAD VARIABLE**

<details>
<summary>Show notes</summary>

~~~~text
Critical speed hack.

COMMAND
           export do="--dry-run=client -o yaml"

HUGE BENEFIT
Instant YAML generation.

EXAMPLE
           kubectl run nginx --image=nginx $do
~~~~

[Source · page 200](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=200)

</details>


## Card 3

**723 · THE `k` ALIAS**

<details>
<summary>Show notes</summary>

~~~~text
Massive speed gain.

COMMAND
           alias k=kubectl

HUGE REALITY
Typing:
           kubectl

hundreds of times wastes mental energy.
~~~~

[Source · page 200](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=200)

</details>


## Card 4

**724 · FAST YAML GENERATION FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical workflow.

FLOW
          kubectl run nginx \
          --image=nginx \

$do > pod.yaml
then:
vi pod.yaml

HUGE BENEFIT
Minimal typing + valid structure.
~~~~

[Source · page 201](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=201)

</details>


## Card 5

**725 · `kubectl explain` IS A SUPERPOWER**

<details>
<summary>Show notes</summary>

~~~~text
Extremely important.

HUGE COMMAND
          kubectl explain pod.spec.containers

HUGE BENEFIT
Faster than documentation searching.
~~~~

[Source · page 201](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=201)

</details>


## Card 6

**726 · `--recursive` TRICK**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

COMMAND
          kubectl explain pod --recursive

HUGE BENEFIT
See entire structure quickly.
~~~~

[Source · page 201](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=201)

</details>


## Card 7

**727 · TAB COMPLETION SAVES HUGE TIME**

<details>
<summary>Show notes</summary>

~~~~text
Critical habit.

HUGE BENEFIT
Avoids:
typos

HUGE RESULT
More speed + fewer mistakes.
~~~~

[Source · page 201](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=201)

</details>


## Card 8

**728 · COPY/PASTE RESOURCE NAMES**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam survival rule.

HUGE RULE

Never manually retype:
long names

HUGE RESULT
Avoids invisible typos.
~~~~

[Source · page 201](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=201)

</details>


## Card 9

**729 · ALWAYS VERIFY IMMEDIATELY**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST exam secrets.

HUGE FLOW
create
→
verify
→
next question

HUGE COMMANDS
          k get
          k describe
          k logs
~~~~

[Source · page 202](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=202)

</details>


## Card 10

**730 · THE 8-MINUTE RULE**

<details>
<summary>Show notes</summary>

~~~~text
Massive exam strategy.

HUGE RULE
If stuck >8 minutes:
move on

HUGE REALITY
Partial points elsewhere are more valuable.
~~~~

[Source · page 202](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=202)

</details>


## Card 11

**731 · `describe` IS YOUR BEST FRIEND**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE RULE
Most failures appear directly in:
          k describe

HUGE GOLDMINE
Events section.
~~~~

[Source · page 202](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=202)

</details>


## Card 12

**732 · EVENTS SOLVE MOST PROBLEMS**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE COMMAND
          k get events --sort-by=.metadata.creationTimestamp

HUGE BENEFIT
Chronological debugging.
~~~~

[Source · page 202](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=202)

</details>


## Card 13

**733 · `--previous` SAVES CRASHLOOPS**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

HUGE COMMAND
           k logs pod --previous

HUGE REALITY
Current container may be empty.
~~~~

[Source · page 203](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=203)

</details>


## Card 14

**734 · FAST DEBUG POD**

<details>
<summary>Show notes</summary>

~~~~text
Massive troubleshooting tool.

COMMAND
           k run debug --rm -it \
           --image=busybox -- sh

HUGE USE CASES
DNS
Services
wget
nslookup
~~~~

[Source · page 203](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=203)

</details>


## Card 15

**735 · ENDPOINTS REVEAL SERVICE TRUTH**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST debugging secrets.

HUGE COMMAND
           k get endpoints

HUGE REALITY
Endpoints show whether Services REALLY work.
~~~~

[Source · page 203](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=203)

</details>


## Card 16

**736 · ALWAYS CHECK LABELS**

<details>
<summary>Show notes</summary>

~~~~text
Critical reflex.

HUGE COMMAND
           k get pods --show-labels

HUGE REALITY
Selectors break constantly.
~~~~

[Source · page 203](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=203)

</details>


## Card 17

**737 · `watch` MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE COMMAND
           k get pods -w

HUGE BENEFIT
Live rollout visibility.
~~~~

[Source · page 203](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=203)

</details>


## Card 18

**738 · FASTEST EXAM DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Extremely important.

FLOW
get
describe
logs
exec

HUGE RESULT
Fast root-cause identification.
~~~~

[Source · page 204](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=204)

</details>


## Card 19

**739 · BIGGEST TIME-WASTING MISTAKES**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP MISTAKES
writing YAML manually = HUGE
debugging too long = HUGE
not verifying = HUGE
ignoring Events = HUGE
~~~~

[Source · page 204](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=204)

</details>


## Card 20

**740 · THE BIGGEST CKAD SPEED SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Strong CKAD candidates are NOT necessarily Kubernetes geniuses.
They are candidates who built:
fast troubleshooting reflexes
fast YAML generation
fast verification habits
until they became:
automatic
~~~~

[Source · page 204](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=204)

</details>
