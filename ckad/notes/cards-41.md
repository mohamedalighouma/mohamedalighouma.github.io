[← Study index](README.md) · [All cards](patterns.md)

# Ingress

- [801 · INGRESS = HTTP ROUTER](#card-1)
- [802 · INGRESS DOES NOT TALK TO PODS DIRECTLY](#card-2)
- [803 · THE MOST IMPORTANT INGRESS DEBUG FLOW](#card-3)
- [804 · 404 ERROR MEANS](#card-4)
- [805 · 502 BAD GATEWAY MEANS](#card-5)
- [806 · 503 SERVICE UNAVAILABLE MEANS](#card-6)
- [807 · HOST-BASED ROUTING](#card-7)
- [808 · PATH-BASED ROUTING](#card-8)
- [809 · `pathType` CONFUSION](#card-9)
- [810 · INGRESS CLASS ISSUES](#card-10)
- [811 · INGRESS CONTROLLER MUST EXIST](#card-11)
- [812 · EMPTY ENDPOINTS BREAK INGRESS](#card-12)
- [813 · WRONG TARGETPORT BREAKS INGRESS](#card-13)
- [814 · TLS INGRESS QUESTIONS](#card-14)
- [815 · TESTING INGRESS INTERNALLY](#card-15)
- [816 · FASTEST INGRESS TROUBLESHOOTING MINDSET](#card-16)
- [817 · MOST COMMON INGRESS EXAM TRAPS](#card-17)
- [818 · EVENTS HELP MASSIVELY](#card-18)
- [819 · FASTEST INGRESS VERIFICATION FLOW](#card-19)
- [820 · THE BIGGEST INGRESS SECRET](#card-20)

## Card 1

**801 · INGRESS = HTTP ROUTER**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE ROLE
Ingress routes:
host/path
→
Service
→
Pods

HUGE FLOW
Client
→ Ingress
→ Service
→ Endpoints
→ Pods
~~~~

[Source · page 222](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=222)

</details>


## Card 2

**802 · INGRESS DOES NOT TALK TO PODS DIRECTLY**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE RULE
Ingress routes to:
Services
NOT directly to Pods.

HUGE RESULT
Broken Service = broken Ingress.
~~~~

[Source · page 222](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=222)

</details>


## Card 3

**803 · THE MOST IMPORTANT INGRESS DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

FLOW
           k describe ingress
           k get svc
           k get endpoints

HUGE BENEFIT
Finds majority of problems quickly.
~~~~

[Source · page 222](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=222)

</details>


## Card 4

**804 · 404 ERROR MEANS**

<details>
<summary>Show notes</summary>

~~~~text
VERY important.

HUGE MEANING
Ingress rule mismatch.

MOST COMMON CAUSES
wrong host
wrong path
typo

HUGE CHECK
          k describe ingress
~~~~

[Source · page 223](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=223)

</details>


## Card 5

**805 · 502 BAD GATEWAY MEANS**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE MEANING
Ingress reached backend Service…
but backend failed.

MOST COMMON CAUSES
no endpoints
bad targetPort
Pods unhealthy

HUGE CHECK
          k get endpoints
~~~~

[Source · page 223](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=223)

</details>


## Card 6

**806 · 503 SERVICE UNAVAILABLE MEANS**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE MEANING
No healthy backend Pods available.

HUGE CHECKS
          k get pods
          k get endpoints
~~~~

[Source · page 223](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=223)

</details>


## Card 7

**807 · HOST-BASED ROUTING**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
           host: app.example.com

HUGE RULE
Requests must match:
Host header

HUGE TEST
           curl -H "Host: app.example.com"
~~~~

[Source · page 223](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=223)

</details>


## Card 8

**808 · PATH-BASED ROUTING**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
           path: /api

HUGE RESULT
Only matching URLs route correctly.
~~~~

[Source · page 224](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=224)

</details>


## Card 9

**809 · `pathType` CONFUSION**

<details>
<summary>Show notes</summary>

~~~~text
Common trap.

VALUES
           Prefix = starts with
           Exact = exact match

HUGE TRAP
Unexpected routing behavior.
~~~~

[Source · page 224](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=224)

</details>


## Card 10

**810 · INGRESS CLASS ISSUES**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE RESULT
Ingress ignored completely.

HUGE CHECK
           k get ingressclass

HUGE FIX
Specify:
           ingressClassName:
~~~~

[Source · page 224](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=224)

</details>


## Card 11

**811 · INGRESS CONTROLLER MUST EXIST**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE RULE

Ingress resource alone does NOTHING.

HUGE REQUIREMENT
Need running controller:
nginx ingress
traefik
etc.

HUGE CHECK
           k get pods -A
~~~~

[Source · page 224](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=224)

</details>


## Card 12

**812 · EMPTY ENDPOINTS BREAK INGRESS**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST exam truths.

HUGE RULE
If Service has:

Ingress cannot route traffic.

HUGE CHECK
           k get endpoints
~~~~

[Source · page 225](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=225)

</details>


## Card 13

**813 · WRONG TARGETPORT BREAKS INGRESS**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE FLOW
Ingress OK
→ Service OK
→ targetPort wrong
→ traffic fails

HUGE CHECK
           k describe svc
~~~~

[Source · page 225](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=225)

</details>


## Card 14

**814 · TLS INGRESS QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
Sometimes appears.

HUGE PATTERN
           tls:
- hosts:

HUGE REQUIREMENT
TLS Secret must exist.

HUGE CHECK
           k get secret
~~~~

[Source · page 225](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=225)

</details>


## Card 15

**815 · TESTING INGRESS INTERNALLY**

<details>
<summary>Show notes</summary>

~~~~text
Very useful.

DEBUG POD
            k run debug --rm -it \

--image=busybox -- sh

HUGE BENEFIT
Test cluster-side routing.
~~~~

[Source · page 226](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=226)

</details>


## Card 16

**816 · FASTEST INGRESS TROUBLESHOOTING MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

THINK
Ingress
→ Service
→ Endpoints
→ Pods

HUGE RULE
Debug layer-by-layer.
~~~~

[Source · page 226](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=226)

</details>


## Card 17

**817 · MOST COMMON INGRESS EXAM TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
wrong host
empty endpoints
wrong targetPort
missing ingress controller
~~~~

[Source · page 226](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=226)

</details>


## Card 18

**818 · EVENTS HELP MASSIVELY**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE COMMAND
            k describe ingress

HUGE BENEFIT
Controller validation errors.
~~~~

[Source · page 226](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=226)

</details>


## Card 19

**819 · FASTEST INGRESS VERIFICATION FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Elite exam habit.

FLOW
            k get ingress

         k describe ingress
         k get svc
         k get endpoints
         curl
~~~~

[Source · page 226](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=226)

</details>


## Card 20

**820 · THE BIGGEST INGRESS SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD Ingress problems are NOT advanced networking.
They are usually:
wrong host
wrong path
broken Service
empty endpoints
wrong ports
The strongest candidates debug:
one routing layer at a time
~~~~

[Source · page 227](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=227)

</details>
