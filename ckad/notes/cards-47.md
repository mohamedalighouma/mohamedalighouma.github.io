[← Study index](README.md) · [All cards](patterns.md)

# Services

- [921 · SERVICE = STABLE NETWORK ACCESS](#card-1)
- [922 · THE MOST IMPORTANT SERVICE COMMAND](#card-2)
- [923 · EMPTY ENDPOINTS = HUGE PROBLEM](#card-3)
- [924 · SELECTOR MISMATCH = MOST COMMON SERVICE FAILURE](#card-4)
- [925 · TARGETPORT VS PORT CONFUSION](#card-5)
- [926 · SERVICE TYPES](#card-6)
- [927 · FAST SERVICE CREATION](#card-7)
- [928 · VERIFY SERVICE PORTS](#card-8)
- [929 · DNS INSIDE KUBERNETES](#card-9)
- [930 · DNS TESTING](#card-10)
- [931 · DNS FAILURES ARE VERY COMMON](#card-11)
- [932 · SERVICE NAME TYPO TRAP](#card-12)
- [933 · CROSS-NAMESPACE DNS](#card-13)
- [934 · HEADLESS SERVICES](#card-14)
- [935 · NODEPORT TRAPS](#card-15)
- [936 · SERVICE DEBUG FLOW](#card-16)
- [937 · SERVICES DO NOT CHECK APP HEALTH](#card-17)
- [938 · FASTEST SERVICE TROUBLESHOOTING MINDSET](#card-18)
- [939 · MOST COMMON SERVICE/DNS EXAM TRAPS](#card-19)
- [940 · THE BIGGEST SERVICE SECRET](#card-20)

## Card 1

**921 · SERVICE = STABLE NETWORK ACCESS**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE ROLE
Service gives stable access to Pods.

HUGE FLOW
Service
           → Endpoints
           → Pods
~~~~

[Source · page 254](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=254)

</details>


## Card 2

**922 · THE MOST IMPORTANT SERVICE COMMAND**

<details>
<summary>Show notes</summary>

~~~~text
Critical reflex.

COMMAND
           k get endpoints

HUGE REALITY
Endpoints reveal whether Service REALLY works.
~~~~

[Source · page 254](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=254)

</details>


## Card 3

**923 · EMPTY ENDPOINTS = HUGE PROBLEM**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST exam truths.

HUGE MEANING
           Service selector matched:

ZERO Pods

HUGE CHECKS
           k get svc
           k get pods --show-labels
~~~~

[Source · page 254](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=254)

</details>


## Card 4

**924 · SELECTOR MISMATCH = MOST COMMON SERVICE FAILURE**

<details>
<summary>Show notes</summary>

~~~~text
VERY HIGH frequency.

HUGE REALITY

One label typo breaks routing.

HUGE CHECK
          selector:

vs Pod labels.
~~~~

[Source · page 254](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=254)

</details>


## Card 5

**925 · TARGETPORT VS PORT CONFUSION**

<details>
<summary>Show notes</summary>

~~~~text
Extremely common.

HUGE DIFFERENCE
port = Service port
targetPort = Pod container port

HUGE TRAP
Wrong targetPort.

HUGE RESULT
Traffic reaches Service but NOT container.
~~~~

[Source · page 255](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=255)

</details>


## Card 6

**926 · SERVICE TYPES**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

COMMON TYPES
ClusterIP = internal
NodePort = external node port
LoadBalancer = cloud LB

HUGE EXAM REALITY
          Most CKAD tasks use:

ClusterIP
~~~~

[Source · page 255](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=255)

</details>


## Card 7

**927 · FAST SERVICE CREATION**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

COMMAND
          kubectl expose deployment nginx \
--port=80 --target-port=8080

HUGE BENEFIT
Fast YAML-free Service creation.
~~~~

[Source · page 255](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=255)

</details>


## Card 8

**928 · VERIFY SERVICE PORTS**

<details>
<summary>Show notes</summary>

~~~~text
Critical habit.

COMMAND

         k describe svc

HUGE CHECK
Port
TargetPort
Endpoints
~~~~

[Source · page 255](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=255)

</details>


## Card 9

**929 · DNS INSIDE KUBERNETES**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE PATTERN
service.namespace.svc.cluster.local

HUGE SHORTCUT
         Usually just:

service-name
inside same namespace.
~~~~

[Source · page 256](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=256)

</details>


## Card 10

**930 · DNS TESTING**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

DEBUG POD
         k run debug --rm -it \
--image=busybox -- sh

HUGE TESTS
nslookup
wget
~~~~

[Source · page 256](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=256)

</details>


## Card 11

**931 · DNS FAILURES ARE VERY COMMON**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE CAUSES
CoreDNS issues
NetworkPolicy blocking
typo
wrong namespace

HUGE CHECK
         k get pods -n kube-system
~~~~

[Source · page 256](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=256)

</details>


## Card 12

**932 · SERVICE NAME TYPO TRAP**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

HUGE REALITY
         Tiny typo causes:

DNS resolution failure

HUGE CHECK
          k get svc
~~~~

[Source · page 256](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=256)

</details>


## Card 13

**933 · CROSS-NAMESPACE DNS**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE RULE
          Different namespace requires:

service.namespace

HUGE EXAMPLE
db.prod
~~~~

[Source · page 257](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=257)

</details>


## Card 14

**934 · HEADLESS SERVICES**

<details>
<summary>Show notes</summary>

~~~~text
Important concept.

HUGE PATTERN
          clusterIP: None

HUGE RESULT
DNS returns Pod IPs directly.

HUGE USE CASES
StatefulSets
databases
~~~~

[Source · page 257](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=257)

</details>


## Card 15

**935 · NODEPORT TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Common.

HUGE REALITY
          NodePort exposes:
          nodeIP:nodePort

HUGE TRAP
Firewall/security restrictions.
~~~~

[Source · page 257](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=257)

</details>


## Card 16

**936 · SERVICE DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

FLOW
          k get svc
          k get endpoints
          k get pods --show-labels
          k describe svc

HUGE BENEFIT

Finds most failures quickly.
~~~~

[Source · page 257](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=257)

</details>


## Card 17

**937 · SERVICES DO NOT CHECK APP HEALTH**

<details>
<summary>Show notes</summary>

~~~~text
Important lesson.

HUGE REALITY
Endpoints may exist even if app is broken.

HUGE RESULT
Need probes for true health.
~~~~

[Source · page 258](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=258)

</details>


## Card 18

**938 · FASTEST SERVICE TROUBLESHOOTING MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

THINK
            Does Service:
select Pods?
have endpoints?
route to correct port?
resolve via DNS?
~~~~

[Source · page 258](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=258)

</details>


## Card 19

**939 · MOST COMMON SERVICE/DNS EXAM TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
selector mismatch
wrong targetPort
empty endpoints
DNS typo
~~~~

[Source · page 258](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=258)

</details>


## Card 20

**940 · THE BIGGEST SERVICE SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD Service problems are NOT advanced networking.
            They are usually:

selector mismatch
wrong targetPort
empty endpoints
DNS typo
            The strongest candidates ALWAYS verify:
            k get endpoints
~~~~

[Source · page 258](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=258)

</details>
