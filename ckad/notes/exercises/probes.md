[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Probes and availability

- [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](#exercise-1)
- [Choose probes for dependency outages, a deadlock and a slow boot.](#exercise-2)
- [Configure HTTP readiness for an app listening on 8080.](#exercise-3)
- [Restart a wedged process after three consecutive failed health checks.](#exercise-4)
- [Allow roughly two minutes for startup without weakening steady-state liveness.](#exercise-5)
- [A probe reports a 404 or refusal. Test the configured path and port.](#exercise-6)
- [A healthy but slow application restarts during peaks. Which probe timing fields should change?](#exercise-7)
- [Test readiness using the presence of a file inside the container.](#exercise-8)
- [Check whether a non-HTTP server accepts TCP connections.](#exercise-9)

## Exercise 1

**A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.**

<details>
<summary>Show solution</summary>

Inspect Ready and individual container readiness, then compare EndpointSlice conditions. An unready endpoint may still be listed but excluded from normal routing.

```bash
kubectl describe pod web
kubectl get endpointslice -l kubernetes.io/service-name=web -o yaml
```

</details>

<details>
<summary>Related notes</summary>

[C005](../cards-01.md#card-5) · [C068](../cards-04.md#card-4) · [C117](../cards-06.md#card-13) · [C189](../cards-10.md#card-5) · [C208](../cards-12.md#card-4) · [C229](../cards-13.md#card-5) · [C300](../cards-16.md#card-16) · [C327](../cards-18.md#card-3) · [C345](../cards-19.md#card-1) · [C410](../cards-22.md#card-6) · [C487](../cards-26.md#card-3) · [C605](../cards-33.md#card-1) · [C611](../cards-33.md#card-7) · [C612](../cards-33.md#card-8) · [C623](../cards-33.md#card-19) · [C696](../cards-38.md#card-12) · [C886](../cards-48.md#card-2) · [C896](../cards-48.md#card-12) · [C897](../cards-48.md#card-13) · [C902](../cards-48.md#card-18) · [PDF 00 · p. 569](../source-00-9.md#page-569) · [PDF 00 · p. 315](../source-00-5.md#page-315) · [PDF 00 · p. 123](../source-00-2.md#page-123) · [PDF 00 · p. 138](../source-00-3.md#page-138)

</details>

[Back to questions](#probes-and-availability)

## Exercise 2

**Choose probes for dependency outages, a deadlock and a slow boot.**

<details>
<summary>Show solution</summary>

Readiness gates traffic. Liveness can restart a stuck container. Startup suppresses the other two checks until successful. Avoid restarting every replica when a shared dependency fails.

</details>

<details>
<summary>Related notes</summary>

[C097](../cards-05.md#card-13) · [C497](../cards-26.md#card-13) · [C624](../cards-33.md#card-20) · [C698](../cards-38.md#card-14) · [C885](../cards-48.md#card-1) · [C904](../cards-48.md#card-20) · [PDF 00 · p. 314](../source-00-5.md#page-314) · [PDF 00 · p. 172](../source-00-3.md#page-172) · [PDF 00 · p. 236](../source-00-4.md#page-236) · [PDF 00 · p. 269](../source-00-5.md#page-269)

</details>

[Back to questions](#probes-and-availability)

## Exercise 3

**Configure HTTP readiness for an app listening on 8080.**

<details>
<summary>Show solution</summary>

Place this beneath the container. Check that the URL works on the Pod network and returns a successful HTTP status.

```yaml
readinessProbe:
  httpGet: {path: /ready, port: 8080}
  periodSeconds: 5
  timeoutSeconds: 2
```

</details>

<details>
<summary>Related notes</summary>

[C163](../cards-08.md#card-19) · [C251](../cards-14.md#card-7) · [C369](../cards-20.md#card-5) · [C469](../cards-25.md#card-5) · [C555](../cards-29.md#card-11) · [C608](../cards-33.md#card-4) · [C890](../cards-48.md#card-6) · [PDF 00 · p. 138](../source-00-3.md#page-138) · [PDF 00 · p. 139](../source-00-3.md#page-139) · [PDF 00 · p. 158](../source-00-3.md#page-158) · [PDF 00 · p. 194](../source-00-3.md#page-194)

</details>

[Back to questions](#probes-and-availability)

## Exercise 4

**Restart a wedged process after three consecutive failed health checks.**

<details>
<summary>Show solution</summary>

Use a liveness endpoint that tests the local process. Confirm a failure is reported in Pod events.

```yaml
livenessProbe:
  httpGet: {path: /live, port: 8080}
  failureThreshold: 3
  periodSeconds: 10
```

</details>

<details>
<summary>Related notes</summary>

[C252](../cards-14.md#card-8) · [C370](../cards-20.md#card-6) · [C470](../cards-25.md#card-6) · [C556](../cards-29.md#card-12) · [C606](../cards-33.md#card-2) · [C609](../cards-33.md#card-5) · [C887](../cards-48.md#card-3) · [PDF 00 · p. 140](../source-00-3.md#page-140) · [PDF 00 · p. 185](../source-00-3.md#page-185) · [PDF 00 · p. 195](../source-00-3.md#page-195) · [PDF 00 · p. 269](../source-00-5.md#page-269)

</details>

[Back to questions](#probes-and-availability)

## Exercise 5

**Allow roughly two minutes for startup without weakening steady-state liveness.**

<details>
<summary>Show solution</summary>

A startup probe with 24 failures at five-second intervals gives an approximate 120-second window. Tune for actual startup latency.

```yaml
startupProbe:
  httpGet: {path: /live, port: 8080}
  failureThreshold: 24
  periodSeconds: 5
```

</details>

<details>
<summary>Related notes</summary>

[C076](../cards-04.md#card-12) · [C098](../cards-05.md#card-14) · [C607](../cards-33.md#card-3) · [C888](../cards-48.md#card-4) · [C899](../cards-48.md#card-15) · [PDF 00 · p. 219](../source-00-4.md#page-219) · [PDF 00 · p. 220](../source-00-4.md#page-220) · [PDF 00 · p. 237](../source-00-4.md#page-237) · [PDF 00 · p. 315](../source-00-5.md#page-315)

</details>

[Back to questions](#probes-and-availability)

## Exercise 6

**A probe reports a 404 or refusal. Test the configured path and port.**

<details>
<summary>Show solution</summary>

Compare the probe with the listener and Pod IP. Test from another Pod when possible. A localhost-only test can conceal an incorrect bind address.

```bash
kubectl describe pod web
kubectl get pod web -o wide
kubectl exec client -- wget -S -O- http://10.0.0.12:8080/ready
```

</details>

<details>
<summary>Related notes</summary>

[C075](../cards-04.md#card-11) · [C099](../cards-05.md#card-15) · [C145](../cards-08.md#card-1) · [C186](../cards-10.md#card-2) · [C290](../cards-16.md#card-6) · [C291](../cards-16.md#card-7) · [C334](../cards-18.md#card-10) · [C390](../cards-21.md#card-6) · [C452](../cards-24.md#card-8) · [C610](../cards-33.md#card-6) · [C620](../cards-33.md#card-16) · [C621](../cards-33.md#card-17) · [C889](../cards-48.md#card-5) · [C900](../cards-48.md#card-16) · [C901](../cards-48.md#card-17) · [C903](../cards-48.md#card-19) · [PDF 00 · p. 67](../source-00-2.md#page-67) · [PDF 00 · p. 117](../source-00-2.md#page-117) · [PDF 00 · p. 139](../source-00-3.md#page-139) · [PDF 00 · p. 219](../source-00-4.md#page-219)

</details>

[Back to questions](#probes-and-availability)

## Exercise 7

**A healthy but slow application restarts during peaks. Which probe timing fields should change?**

<details>
<summary>Show solution</summary>

Measure response latency. timeoutSeconds limits one attempt, periodSeconds sets cadence, failureThreshold counts consecutive failures and initialDelaySeconds delays initial checks. Confirm the restart reason first.

```bash
kubectl explain pod.spec.containers.livenessProbe
```

</details>

<details>
<summary>Related notes</summary>

[C035](../cards-02.md#card-14) · [C187](../cards-10.md#card-3) · [C302](../cards-16.md#card-18) · [C354](../cards-19.md#card-10) · [C616](../cards-33.md#card-12) · [C617](../cards-33.md#card-13) · [C618](../cards-33.md#card-14) · [C619](../cards-33.md#card-15) · [C622](../cards-33.md#card-18) · [C690](../cards-38.md#card-6) · [C893](../cards-48.md#card-9) · [C894](../cards-48.md#card-10) · [C895](../cards-48.md#card-11) · [C898](../cards-48.md#card-14) · [PDF 00 · p. 172](../source-00-3.md#page-172) · [PDF 00 · p. 185](../source-00-3.md#page-185) · [PDF 00 · p. 219](../source-00-4.md#page-219) · [PDF 00 · p. 237](../source-00-4.md#page-237)

</details>

[Back to questions](#probes-and-availability)

## Exercise 8

**Test readiness using the presence of a file inside the container.**

<details>
<summary>Show solution</summary>

The executable must exist and return zero. The exec action runs directly without shell interpolation.

```yaml
readinessProbe:
  exec:
    command: ["test", "-f", "/tmp/ready"]
```

</details>

<details>
<summary>Related notes</summary>

[C613](../cards-33.md#card-9) · [C614](../cards-33.md#card-10) · [C892](../cards-48.md#card-8) · [PDF 00 · p. 589](../source-00-10.md#page-589) · [PDF 00 · p. 752](../source-00-12.md#page-752)

</details>

[Back to questions](#probes-and-availability)

## Exercise 9

**Check whether a non-HTTP server accepts TCP connections.**

<details>
<summary>Show solution</summary>

A successful connection proves the port accepts traffic, not that an application transaction succeeds.

```yaml
readinessProbe:
  tcpSocket: {port: 5432}
```

</details>

<details>
<summary>Related notes</summary>

[C615](../cards-33.md#card-11) · [C891](../cards-48.md#card-7) · [PDF 00 · p. 590](../source-00-10.md#page-590) · [PDF 00 · p. 751](../source-00-12.md#page-751)

</details>

[Back to questions](#probes-and-availability)

[Next topic →](configuration.md)
