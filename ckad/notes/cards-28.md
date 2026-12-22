[← Study index](README.md) · [All cards](patterns.md)

# kubectl explain

- [541 · `kubectl explain`](#card-1)
- [542 · RECURSIVE EXPLAIN](#card-2)
- [543 · JSONPATH = MASSIVE SPEED BOOST](#card-3)
- [544 · WATCH MODE](#card-4)
- [545 · CUSTOM COLUMNS](#card-5)
- [546 · SORTING OUTPUT](#card-6)
- [547 · LABEL FILTERING](#card-7)
- [548 · FIELD SELECTORS](#card-8)
- [549 · DRY RUN YAML GENERATION](#card-9)
- [550 · INLINE EDITING WITH `kubectl edit`](#card-10)
- [551 · FAST SCALING](#card-11)
- [552 · FAST IMAGE UPDATE](#card-12)
- [553 · PORT FORWARDING](#card-13)
- [554 · TEMP DEBUG PODS](#card-14)
- [555 · COPYING FILES](#card-15)
- [556 · EXECUTION SHORTCUTS](#card-16)
- [557 · ALL RESOURCES VIEW](#card-17)
- [558 · EVENTS TIMELINE](#card-18)
- [559 · ROLLOUT COMMANDS](#card-19)
- [560 · THE BIGGEST KUBECTL SECRET](#card-20)

## Card 1

**541 · `kubectl explain`**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST exam weapons.

WHY?
Because it replaces:

guessing YAML structure

EXAMPLES
          kubectl explain pod.spec
          kubectl explain deployment.spec.strategy
          kubectl explain pod.spec.containers.resources

HUGE BENEFIT
Less memorization.
~~~~

[Source · page 155](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=155)

</details>


## Card 2

**542 · RECURSIVE EXPLAIN**

<details>
<summary>Show notes</summary>

~~~~text
Massive hidden feature.

COMMAND
          kubectl explain pod --recursive

HUGE BENEFIT
Shows entire schema tree quickly.

PERFECT FOR
probes
securityContext
volumes
~~~~

[Source · page 155](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=155)

</details>


## Card 3

**543 · JSONPATH = MASSIVE SPEED BOOST**

<details>
<summary>Show notes</summary>

~~~~text
Very powerful.

EXAMPLES
           k get pod nginx -o jsonpath='{.status.phase}'

GET IMAGE FAST
           k get pod nginx -o jsonpath='{.spec.containers[*].image}'

GET NODE FAST
           k get pod nginx -o jsonpath='{.spec.nodeName}'

HUGE BENEFIT
No huge YAML reading.
~~~~

[Source · page 155](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=155)

</details>


## Card 4

**544 · WATCH MODE**

<details>
<summary>Show notes</summary>

~~~~text
Very underrated.

COMMAND
           k get pods -w

PERFECT FOR
rollouts
probe debugging
restarts

HUGE BENEFIT
Live visibility.
~~~~

[Source · page 156](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=156)

</details>


## Card 5

**545 · CUSTOM COLUMNS**

<details>
<summary>Show notes</summary>

~~~~text
Very powerful for debugging.

EXAMPLE
           k get pods -o custom-columns=\

NAME:.metadata.name,\
STATUS:.status.phase,\
READY:.status.containerStatuses[*].ready

HUGE BENEFIT
Focused information only.
~~~~

[Source · page 156](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=156)

</details>


## Card 6

**546 · SORTING OUTPUT**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

EXAMPLE
         k get pods --sort-by=.metadata.creationTimestamp

PERFECT FOR
finding newest failing Pods
~~~~

[Source · page 156](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=156)

</details>


## Card 7

**547 · LABEL FILTERING**

<details>
<summary>Show notes</summary>

~~~~text
Extremely important.

COMMAND
         k get pods -l app=nginx

HUGE BENEFIT
Fast resource isolation.
~~~~

[Source · page 157](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=157)

</details>


## Card 8

**548 · FIELD SELECTORS**

<details>
<summary>Show notes</summary>

~~~~text
Very underrated.

EXAMPLES
         k get pods --field-selector=status.phase=Running

EVENTS ONLY WARNINGS
         k get events --field-selector type=Warning

HUGE BENEFIT
Less noise.
~~~~

[Source · page 157](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=157)

</details>


## Card 9

**549 · DRY RUN YAML GENERATION**

<details>
<summary>Show notes</summary>

~~~~text
One of the MOST important exam tools.

COMMAND
         k run nginx --image=nginx \

--dry-run=client -o yaml

HUGE BENEFITS
Avoid:

apiVersion errors
indentation mistakes
schema issues
~~~~

[Source · page 157](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=157)

</details>


## Card 10

**550 · INLINE EDITING WITH `kubectl edit`**

<details>
<summary>Show notes</summary>

~~~~text
Very powerful.

COMMAND
        k edit deployment nginx

PERFECT FOR
small fixes

HUGE TRAP
Be careful with indentation.
~~~~

[Source · page 158](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=158)

</details>


## Card 11

**551 · FAST SCALING**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

COMMAND
        k scale deployment web \

--replicas=5

HUGE BENEFIT
Instant rollout changes.
~~~~

[Source · page 158](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=158)

</details>


## Card 12

**552 · FAST IMAGE UPDATE**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

COMMAND
        k set image deployment/web \

nginx=nginx:1.25

HUGE BENEFIT
Faster than YAML editing.
~~~~

[Source · page 158](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=158)

</details>


## Card 13

**553 · PORT FORWARDING**

<details>
<summary>Show notes</summary>

~~~~text
Very underrated debugging trick.

COMMAND
        k port-forward svc/web 8080:80

HUGE BENEFIT
Direct local testing.

PERFECT FOR
Services
apps
HTTP checks
~~~~

[Source · page 158](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=158)

</details>


## Card 14

**554 · TEMP DEBUG PODS**

<details>
<summary>Show notes</summary>

~~~~text
One of the strongest networking tools.

COMMAND
          k run debug --rm -it \

--image=busybox -- sh

PERFECT FOR
DNS
network
wget
curl
~~~~

[Source · page 159](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=159)

</details>


## Card 15

**555 · COPYING FILES**

<details>
<summary>Show notes</summary>

~~~~text
Useful sometimes.

COMMAND
          k cp local.txt pod:/tmp/

HUGE USE CASES
config testing
debugging
~~~~

[Source · page 159](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=159)

</details>


## Card 16

**556 · EXECUTION SHORTCUTS**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

EXAMPLES
          k exec pod -- env
          k exec pod -- ls /etc/config
          k exec pod -- cat /etc/hosts

HUGE BENEFIT

Fast inside visibility.
~~~~

[Source · page 159](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=159)

</details>


## Card 17

**557 · ALL RESOURCES VIEW**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

COMMAND
          k get all

HUGE BENEFIT
Quick environment overview.

HUGE LIMITATION
Does NOT show:

ConfigMaps
Secrets
Ingress
PVCs
~~~~

[Source · page 160](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=160)

</details>


## Card 18

**558 · EVENTS TIMELINE**

<details>
<summary>Show notes</summary>

~~~~text
Very powerful for troubleshooting.

COMMAND
          k get events \

--sort-by=.metadata.creationTimestamp

HUGE BENEFIT
See failure sequence clearly.
~~~~

[Source · page 160](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=160)

</details>


## Card 19

**559 · ROLLOUT COMMANDS**

<details>
<summary>Show notes</summary>

~~~~text
Critical deployment tools.

EXAMPLES
          k rollout status deployment/web
          k rollout undo deployment/web
          k rollout history deployment/web

HUGE BENEFIT
Safe deployment management.
~~~~

[Source · page 160](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=160)

</details>


## Card 20

**560 · THE BIGGEST KUBECTL SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Strong CKAD candidates do NOT memorize:

thousands of commands

They master a SMALL SET of:

high-leverage kubectl superpowers

used repeatedly for:

creation
verification
debugging
repair
~~~~

[Source · page 160](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=160)

</details>
