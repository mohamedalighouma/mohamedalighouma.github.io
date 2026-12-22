[← Study index](README.md) · [All cards](patterns.md)

# Pod diagnosis

- [401 · UNIVERSAL POD DEBUG FLOW](#card-1)
- [402 · SERVICE DEBUG FLOW](#card-2)
- [403 · NETWORK DEBUG FLOW](#card-3)
- [404 · RBAC DEBUG FLOW](#card-4)
- [405 · PVC DEBUG FLOW](#card-5)
- [406 · PROBE DEBUG FLOW](#card-6)
- [407 · INGRESS DEBUG FLOW](#card-7)
- [408 · NETWORKPOLICY DEBUG FLOW](#card-8)
- [409 · MULTI-CONTAINER DEBUG FLOW](#card-9)
- [410 · INITCONTAINER DEBUG FLOW](#card-10)
- [411 · IMAGEPULL DEBUG FLOW](#card-11)
- [412 · OOM DEBUG FLOW](#card-12)
- [413 · HPA DEBUG FLOW](#card-13)
- [414 · DEPLOYMENT DEBUG FLOW](#card-14)
- [415 · CRONJOB DEBUG FLOW](#card-15)
- [416 · CONFIGMAP/SECRET DEBUG FLOW](#card-16)
- [417 · NODE/SCHEDULING DEBUG FLOW](#card-17)
- [418 · THE “DESCRIBE FIRST” STRATEGY](#card-18)
- [419 · THE “VERIFY IMMEDIATELY” STRATEGY](#card-19)
- [420 · THE BIGGEST CKAD TROUBLESHOOTING SECRET](#card-20)

## Card 1

**401 · UNIVERSAL POD DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use this for:

CrashLoopBackOff
Error

Pending

Running but broken

FLOW

k get pods

k describe pod <pod>

k logs <pod>

k logs <pod> --previous

WHY THIS WORKS

            Command                                     Purpose

            get                 quick status

            describe            events/probes

            logs                current app

            previous            crash root cause
~~~~

[Source · page 97](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=97)

</details>


## Card 2

**402 · SERVICE DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

Service unreachable

FLOW

k get svc

k get endpoints

k get pods --show-labels

k describe svc

HUGE RULE

Endpoints are the truth

IF NO ENDPOINTS

Usually:

            Cause               Frequency

            selector mismatch   VERY HIGH

            Pods not Ready      HIGH
~~~~

[Source · page 98](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=98)

</details>


## Card 3

**403 · NETWORK DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

timeouts

DNS failures

connectivity issues

FLOW

nslookup service

wget service

k get endpoints

k describe netpol

HUGE DIFFERENCE

            Symptom        Meaning

            DNS fail       resolution

            timeout        connectivity

            refused        app/port
~~~~

[Source · page 98](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=98)

</details>


## Card 4

**404 · RBAC DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

Forbidden

appears.

FLOW

kubectl auth can-i

k describe role

k describe rolebinding

HUGE RULE

Never guess permissions.

VERIFY them.
~~~~

[Source · page 99](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=99)

</details>


## Card 5

**405 · PVC DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

Pod Pending with storage

FLOW

k get pvc

k describe pvc

k get pv

HUGE LESSON

PVC issues often block Pod scheduling.
~~~~

[Source · page 99](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=99)

</details>


## Card 6

**406 · PROBE DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

Pod Running but unhealthy

FLOW

k describe pod

k logs pod

wget localhost:port/path

CHECK

            Thing                        Why

            path                         typo

            port                         mismatch

            timing                       startup too slow
~~~~

[Source · page 100](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=100)

</details>


## Card 7

**407 · INGRESS DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

404

502

503

FLOW

k describe ingress

k get svc

k get endpoints

curl -H "Host: app.example.com"

HUGE RULE

Most Ingress issues are actually:

backend issues
~~~~

[Source · page 100](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=100)

</details>


## Card 8

**408 · NETWORKPOLICY DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

traffic unexpectedly blocked

FLOW

k describe netpol

k get pods --show-labels

nslookup kubernetes.default

wget service

HUGE HIDDEN TRAP

DNS blocked.
~~~~

[Source · page 101](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=101)

</details>


## Card 9

**409 · MULTI-CONTAINER DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

sidecars

multiple containers

FLOW

k describe pod

k logs pod -c app

k logs pod -c sidecar

HUGE TRAP

Wrong container logs.
~~~~

[Source · page 101](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=101)

</details>


## Card 10

**410 · INITCONTAINER DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

Init:0/1

FLOW

k describe pod

k logs pod -c init-container

HUGE RULE

Main app waits for init success.
~~~~

[Source · page 102](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=102)

</details>


## Card 11

**411 · IMAGEPULL DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

ImagePullBackOff

ErrImagePull

FLOW

k describe pod

LOOK FOR

            Cause                  Frequency

            image typo          VERY HIGH

            wrong tag           HIGH

            auth issue          MEDIUM
~~~~

[Source · page 102](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=102)

</details>


## Card 12

**412 · OOM DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

OOMKilled

FLOW

k describe pod

k top pod

HUGE FIX

limits.memory
~~~~

[Source · page 103](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=103)

</details>


## Card 13

**413 · HPA DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when:

autoscaling not working

FLOW

k top pods

k describe hpa

HUGE RULE

HPA needs:

metrics-server + CPU requests
~~~~

[Source · page 103](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=103)

</details>


## Card 14

**414 · DEPLOYMENT DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when rollout broken.

FLOW

k rollout status deployment/app

k describe deployment app

k get rs

HUGE RULE

ReplicaSets reveal rollout history.
~~~~

[Source · page 103](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=103)

</details>


## Card 15

**415 · CRONJOB DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when scheduled jobs fail.

HUGE TIME SAVER

DO NOT WAIT FOR CRON.

FLOW

kubectl create job \

--from=cronjob/app test

THEN

k logs job/test
~~~~

[Source · page 104](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=104)

</details>


## Card 16

**416 · CONFIGMAP/SECRET DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when app config missing.

FLOW

k get cm

k get secret

k exec pod -- env

k exec pod -- ls

HUGE RULE

Always verify INSIDE Pod.
~~~~

[Source · page 104](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=104)

</details>


## Card 17

**417 · NODE/SCHEDULING DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Use when Pods stay Pending.

FLOW

k describe pod

k describe node

LOOK FOR

           Issue                           Meaning

           taints                          blocked scheduling

           resources                       insufficient CPU/memory

           nodeSelector                    no matching node
~~~~

[Source · page 105](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=105)

</details>


## Card 18

**418 · THE “DESCRIBE FIRST” STRATEGY**

<details>
<summary>Show notes</summary>

~~~~text
One of the strongest habits.

WHY?

Because:

describe combines many debugging signals

HUGE BENEFIT

Less random investigation.
~~~~

[Source · page 105](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=105)

</details>


## Card 19

**419 · THE “VERIFY IMMEDIATELY” STRATEGY**

<details>
<summary>Show notes</summary>

~~~~text
After every task:

k get

k describe

k logs

HUGE RULE

Verification = points.
~~~~

[Source · page 106](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=106)

</details>


## Card 20

**420 · THE BIGGEST CKAD TROUBLESHOOTING SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Elite candidates stop “thinking from scratch.”

Instead they use:

repeatable troubleshooting flows

That dramatically improves:

speed

confidence

mental clarity

passing probability
~~~~

[Source · page 106](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=106)

</details>
