[← Study index](README.md) · [All cards](patterns.md)

# Health checks

- [941 · PROBES = HEALTH CHECKS](#card-1)
- [942 · READINESS PROBE](#card-2)
- [943 · LIVENESS PROBE](#card-3)
- [944 · STARTUP PROBE](#card-4)
- [945 · MOST IMPORTANT PROBE DEBUG COMMAND](#card-5)
- [946 · HTTP PROBE PATTERN](#card-6)
- [947 · TCP PROBES](#card-7)
- [948 · EXEC PROBES](#card-8)
- [949 · INITIALDELAYSECONDS](#card-9)
- [950 · PERIODSECONDS](#card-10)
- [951 · FAILURETHRESHOLD](#card-11)
- [952 · SUCCESSFUL READINESS FLOW](#card-12)
- [953 · READINESS FAILURE SYMPTOMS](#card-13)
- [954 · LIVENESS FAILURE SYMPTOMS](#card-14)
- [955 · STARTUP PROBE SAVES APPS](#card-15)
- [956 · FAST PROBE DEBUG FLOW](#card-16)
- [957 · CURL INSIDE CONTAINER](#card-17)
- [958 · PROBES + SERVICES RELATIONSHIP](#card-18)
- [959 · MOST COMMON PROBE EXAM TRAPS](#card-19)
- [960 · THE BIGGEST PROBE SECRET](#card-20)

## Card 1

**941 · PROBES = HEALTH CHECKS**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE ROLE
           Kubernetes uses probes to decide:

Can traffic go to Pod?
Should container restart?
Has app started yet?
~~~~

[Source · page 259](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=259)

</details>


## Card 2

**942 · READINESS PROBE**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE PURPOSE
           Determines:

Can Pod receive traffic?

HUGE RESULT
           Failure removes Pod from:

Service endpoints

HUGE IMPORTANT FACT
           Readiness failure:

does NOT restart container
~~~~

[Source · page 259](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=259)

</details>


## Card 3

**943 · LIVENESS PROBE**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE PURPOSE
           Determines:

Is container still alive?

HUGE RESULT
           Failure causes:

container restart

HUGE DANGER

          Bad liveness probe:

creates CrashLoopBackOff
~~~~

[Source · page 259](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=259)

</details>


## Card 4

**944 · STARTUP PROBE**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE PURPOSE
Protects slow-starting applications.

HUGE RESULT
Liveness/readiness ignored until startup succeeds.

HUGE USE CASES
Java
databases
large apps
~~~~

[Source · page 260](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=260)

</details>


## Card 5

**945 · MOST IMPORTANT PROBE DEBUG COMMAND**

<details>
<summary>Show notes</summary>

~~~~text
Critical reflex.

COMMAND
          k describe pod

HUGE GOLDMINE
          Events show:

probe failures
~~~~

[Source · page 260](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=260)

</details>


## Card 6

**946 · HTTP PROBE PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
          httpGet:
          path: /health
          port: 8080

HUGE TRAP
Wrong path or port.
~~~~

[Source · page 260](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=260)

</details>


## Card 7

**947 · TCP PROBES**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE PURPOSE
Checks open TCP socket.

PATTERN
          tcpSocket:
          port: 3306

HUGE USE CASES
databases
TCP services
~~~~

[Source · page 260](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=260)

</details>


## Card 8

**948 · EXEC PROBES**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE PATTERN
         exec:
         command:

HUGE USE CASE
Internal app checks.

HUGE TRAP
Bad shell command syntax.
~~~~

[Source · page 261](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=261)

</details>


## Card 9

**949 · INITIALDELAYSECONDS**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE PURPOSE
Wait before probe starts.

HUGE TRAP
Delay too short.

HUGE RESULT
Container killed before app fully starts.
~~~~

[Source · page 261](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=261)

</details>


## Card 10

**950 · PERIODSECONDS**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE ROLE
How often probe runs.

HUGE TRAP
Too frequent checks.
~~~~

[Source · page 261](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=261)

</details>


## Card 11

**951 · FAILURETHRESHOLD**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE ROLE
Failures before action triggered.

HUGE RESULT
Higher threshold = more tolerant.
~~~~

[Source · page 261](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=261)

</details>


## Card 12

**952 · SUCCESSFUL READINESS FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE FLOW
Readiness succeeds
          → Pod added to endpoints
          → traffic allowed

HUGE CHECK
          k get endpoints
~~~~

[Source · page 262](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=262)

</details>


## Card 13

**953 · READINESS FAILURE SYMPTOMS**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE SYMPTOMS
Service unreachable
Pod Running
endpoints empty

HUGE ROOT CAUSE
Readiness failing.
~~~~

[Source · page 262](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=262)

</details>


## Card 14

**954 · LIVENESS FAILURE SYMPTOMS**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE SYMPTOMS
restarts increasing
CrashLoopBackOff

HUGE ROOT CAUSE
Bad liveness probe.
~~~~

[Source · page 262](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=262)

</details>


## Card 15

**955 · STARTUP PROBE SAVES APPS**

<details>
<summary>Show notes</summary>

~~~~text
Critical lesson.

HUGE REALITY
          Without startupProbe:

slow apps may restart forever

HUGE FIX
Add startupProbe.
~~~~

[Source · page 262](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=262)

</details>


## Card 16

**956 · FAST PROBE DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

FLOW
          k describe pod
          k logs
          k get endpoints

HUGE BENEFIT
Finds most probe failures quickly.
~~~~

[Source · page 263](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=263)

</details>


## Card 17

**957 · CURL INSIDE CONTAINER**

<details>
<summary>Show notes</summary>

~~~~text
Elite debugging trick.

HUGE COMMAND
          k exec -it pod -- sh
          then:
          curl localhost:8080/health

HUGE BENEFIT
Validate probe manually.
~~~~

[Source · page 263](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=263)

</details>


## Card 18

**958 · PROBES + SERVICES RELATIONSHIP**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE RULE
          Readiness controls:

Service endpoints

HUGE RESULT
          Failing readiness:

removes Pod from traffic
~~~~

[Source · page 263](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=263)

</details>


## Card 19

**959 · MOST COMMON PROBE EXAM TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
wrong path
wrong port
initialDelay too short
liveness/readiness confusion
~~~~

[Source · page 263](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=263)

</details>


## Card 20

**960 · THE BIGGEST PROBE SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD probe failures are NOT Kubernetes complexity.
          They are usually:

wrong URL
wrong port

bad timing
probe type confusion
         The strongest candidates ALWAYS inspect:
         k describe pod

FIRST.
~~~~

[Source · page 263](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=263)

</details>
