[← Study index](README.md) · [All cards](patterns.md)

# ImagePullBackOff

- [781 · IMAGEPULLBACKOFF MEANS](#card-1)
- [782 · THE MOST IMPORTANT COMMAND](#card-2)
- [783 · MOST COMMON CAUSE #1](#card-3)
- [784 · MOST COMMON CAUSE #2](#card-4)
- [785 · MOST COMMON CAUSE #3](#card-5)
- [786 · IMAGEPULLSECRET PATTERN](#card-6)
- [787 · MOST COMMON CAUSE #4](#card-7)
- [788 · `ErrImagePull` VS `ImagePullBackOff`](#card-8)
- [789 · IMAGEPULLPOLICY CONFUSION](#card-9)
- [790 · FAST IMAGE DEBUG FLOW](#card-10)
- [791 · VERIFY IMAGE USED BY POD](#card-11)
- [792 · IMAGE ERRORS VS CRASHLOOPS](#card-12)
- [793 · MULTI-CONTAINER IMAGE FAILURES](#card-13)
- [794 · INITCONTAINER IMAGE FAILURES](#card-14)
- [795 · FASTEST IMAGE TROUBLESHOOTING MINDSET](#card-15)
- [796 · COMMON REGISTRY SECRET MISTAKES](#card-16)
- [797 · VERIFY SECRET EXISTS](#card-17)
- [798 · EVENTS ARE EVERYTHING](#card-18)
- [799 · BIGGEST IMAGEPULL EXAM TRAPS](#card-19)
- [800 · THE BIGGEST IMAGEPULL SECRET](#card-20)

## Card 1

**781 · IMAGEPULLBACKOFF MEANS**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE MEANING
Kubernetes cannot:
download the container image

HUGE RESULT
Container never starts.
~~~~

[Source · page 217](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=217)

</details>


## Card 2

**782 · THE MOST IMPORTANT COMMAND**

<details>
<summary>Show notes</summary>

~~~~text
Critical reflex.

COMMAND
          k describe pod

HUGE GOLDMINE
Events section shows:
exact pull failure reason
~~~~

[Source · page 217](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=217)

</details>


## Card 3

**783 · MOST COMMON CAUSE #1**

<details>
<summary>Show notes</summary>

~~~~text
VERY HIGH frequency.

CAUSE
wrong image name

HUGE EXAMPLES
ngnix
ubunut
typo

HUGE FIX
Correct image spelling.
~~~~

[Source · page 217](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=217)

</details>


## Card 4

**784 · MOST COMMON CAUSE #2**

<details>
<summary>Show notes</summary>

~~~~text
VERY HIGH frequency.

CAUSE
wrong image tag

HUGE EXAMPLES
nginx:999
app:v99

HUGE EVENT
manifest unknown

HUGE FIX
Use valid tag.
~~~~

[Source · page 217](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=217)

</details>


## Card 5

**785 · MOST COMMON CAUSE #3**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

CAUSE
private registry authentication failure

HUGE EVENT
unauthorized

HUGE FIX
Configure:
          imagePullSecrets
~~~~

[Source · page 218](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=218)

</details>


## Card 6

**786 · IMAGEPULLSECRET PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
          imagePullSecrets:

- name: regcred

HUGE RULE
Secret must exist in SAME namespace.
~~~~

[Source · page 218](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=218)

</details>


## Card 7

**787 · MOST COMMON CAUSE #4**

<details>
<summary>Show notes</summary>

~~~~text
Common.

CAUSE
registry/network unreachable

HUGE EVENTS

connection refused
timeout
DNS failure

HUGE DEBUG
Use debug Pod.
~~~~

[Source · page 218](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=218)

</details>


## Card 8

**788 · `ErrImagePull` VS `ImagePullBackOff`**

<details>
<summary>Show notes</summary>

~~~~text
Important distinction.

HUGE FLOW
          ErrImagePull = immediate failure
          ImagePullBackOff = retry/backoff mode

HUGE RESULT
Kubernetes retries automatically.
~~~~

[Source · page 219](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=219)

</details>


## Card 9

**789 · IMAGEPULLPOLICY CONFUSION**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE VALUES
          Always = always pull
          IfNotPresent = cache allowed
          Never = local only

HUGE TRAP
Using:
          Never

without local image.
~~~~

[Source · page 219](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=219)

</details>


## Card 10

**790 · FAST IMAGE DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical workflow.

FLOW
          k describe pod
          k get events

HUGE BENEFIT
Finds most image issues instantly.
~~~~

[Source · page 219](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=219)

</details>


## Card 11

**791 · VERIFY IMAGE USED BY POD**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

COMMAND
          k get pod pod \

-o jsonpath='{.spec.containers[*].image}'

HUGE BENEFIT

Catches typos quickly.
~~~~

[Source · page 219](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=219)

</details>


## Card 12

**792 · IMAGE ERRORS VS CRASHLOOPS**

<details>
<summary>Show notes</summary>

~~~~text
Critical distinction.

HUGE DIFFERENCE
            ImagePullBackOff = image never starts

CrashLoopBackOff = image starts then crashes

HUGE RESULT
Different debugging strategy.
~~~~

[Source · page 220](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=220)

</details>


## Card 13

**793 · MULTI-CONTAINER IMAGE FAILURES**

<details>
<summary>Show notes</summary>

~~~~text
Sometimes appears.

HUGE REALITY
One bad image can block whole Pod.

HUGE CHECK
            k describe pod

Look for:
specific failing container
~~~~

[Source · page 220](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=220)

</details>


## Card 14

**794 · INITCONTAINER IMAGE FAILURES**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE RESULT
Pod stuck in:
Init:

HUGE DEBUG
            k describe pod
~~~~

[Source · page 220](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=220)

</details>


## Card 15

**795 · FASTEST IMAGE TROUBLESHOOTING MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

THINK
Does image:
exist?
have correct tag?
require auth?
pull successfully?
~~~~

[Source · page 220](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=220)

</details>


## Card 16

**796 · COMMON REGISTRY SECRET MISTAKES**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
wrong namespace
wrong secret name
missing dockerconfigjson
~~~~

[Source · page 220](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=220)

</details>


## Card 17

**797 · VERIFY SECRET EXISTS**

<details>
<summary>Show notes</summary>

~~~~text
Critical reflex.

COMMAND
           k get secret

HUGE CHECK
Correct namespace.
~~~~

[Source · page 221](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=221)

</details>


## Card 18

**798 · EVENTS ARE EVERYTHING**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE REALITY
Image problems are usually obvious directly inside:
Events

HUGE MISTAKE
Candidates waste time editing YAML before reading Events.
~~~~

[Source · page 221](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=221)

</details>


## Card 19

**799 · BIGGEST IMAGEPULL EXAM TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
typo in image
invalid tag
forgetting imagePullSecrets
wrong namespace
~~~~

[Source · page 221](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=221)

</details>


## Card 20

**800 · THE BIGGEST IMAGEPULL SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD image failures are NOT Kubernetes complexity.
They are usually:
typos
bad tags
registry auth issues
The strongest candidates immediately inspect:
           k describe pod

before touching YAML.
~~~~

[Source · page 221](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=221)

</details>
