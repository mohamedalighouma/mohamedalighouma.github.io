[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Services and DNS

- [A Service exists but has no usable backends. Find the first broken link.](#exercise-1)
- [Repair the shop Service selector when its app value is shpo and the Pods use shop.](#exercise-2)
- [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](#exercise-3)
- [Route HTTP and metrics through one Service using named ports.](#exercise-4)
- [DNS works but the client gets connection refused. Compare the Pod and Service paths.](#exercise-5)
- [Separate a timeout from a DNS failure using a real client.](#exercise-6)
- [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](#exercise-7)
- [Choose ClusterIP, NodePort or LoadBalancer for three access requirements.](#exercise-8)
- [Test a Service from your laptop without changing its type.](#exercise-9)
- [Compare DNS answers for an ordinary and a headless Service.](#exercise-10)
- [Map the ports in a request to foo:6262 backed by two Pods listening on 8080. Which object creates replacement Pods?](#exercise-11)

## Exercise 1

**A Service exists but has no usable backends. Find the first broken link.**

<details>
<summary>Show solution</summary>

Compare namespace and all selector labels with Pod labels. Inspect EndpointSlice addresses and ready conditions. A selectorless Service needs separately managed endpoints.

```bash
kubectl describe svc shop
kubectl get pods --show-labels
kubectl get endpointslice -l kubernetes.io/service-name=shop -o yaml
```

</details>

<details>
<summary>Related notes</summary>

[C004](../cards-01.md#card-4) · [C092](../cards-05.md#card-8) · [C113](../cards-06.md#card-9) · [C118](../cards-06.md#card-14) · [C139](../cards-07.md#card-15) · [C161](../cards-08.md#card-17) · [C180](../cards-09.md#card-16) · [C209](../cards-12.md#card-5) · [C228](../cards-13.md#card-4) · [C239](../cards-13.md#card-15) · [C246](../cards-14.md#card-2) · [C267](../cards-15.md#card-3) · [C314](../cards-17.md#card-10) · [C328](../cards-18.md#card-4) · [C335](../cards-18.md#card-11) · [C346](../cards-19.md#card-2) · [C386](../cards-21.md#card-2) · [C411](../cards-22.md#card-7) · [C430](../cards-23.md#card-6) · [C465](../cards-25.md#card-1) · [C485](../cards-26.md#card-1) · [C679](../cards-37.md#card-15) · [C778](../cards-42.md#card-14) · [C866](../cards-47.md#card-2) · [C867](../cards-47.md#card-3) · [C868](../cards-47.md#card-4) · [C880](../cards-47.md#card-16) · [C882](../cards-47.md#card-18) · [C883](../cards-47.md#card-19) · [C884](../cards-47.md#card-20) · [PDF 00 · p. 567](../source-00-9.md#page-567) · [PDF 00 · p. 564](../source-00-9.md#page-564) · [PDF 00 · p. 563](../source-00-9.md#page-563) · [PDF 00 · p. 313](../source-00-5.md#page-313)

</details>

[Back to questions](#services-and-dns)

## Exercise 2

**Repair the shop Service selector when its app value is shpo and the Pods use shop.**

<details>
<summary>Show solution</summary>

Check for additional selector keys, correct the value and confirm the selected addresses.

```bash
kubectl patch svc shop --type=merge -p '{"spec":{"selector":{"app":"shop"}}}'
kubectl get endpointslice -l kubernetes.io/service-name=shop
```

</details>

<details>
<summary>Related notes</summary>

[C082](../cards-04.md#card-18) · [C158](../cards-08.md#card-14) · [C227](../cards-13.md#card-3) · [C270](../cards-15.md#card-6) · [C286](../cards-16.md#card-2) · [C351](../cards-19.md#card-7) · [C380](../cards-20.md#card-16) · [C427](../cards-23.md#card-3) · [C450](../cards-24.md#card-6) · [C680](../cards-37.md#card-16) · [PDF 00 · p. 570](../source-00-9.md#page-570) · [PDF 00 · p. 312](../source-00-5.md#page-312) · [PDF 00 · p. 116](../source-00-2.md#page-116) · [PDF 00 · p. 136](../source-00-3.md#page-136)

</details>

[Back to questions](#services-and-dns)

## Exercise 3

**Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.**

<details>
<summary>Show solution</summary>

Clients use the Service port. The target port points to the application listener. Declaring containerPort does not start a listener.

```bash
kubectl expose deployment shop --port=8080 --target-port=80
kubectl get svc shop -o yaml
kubectl exec client -- wget -qO- http://shop:8080
```

</details>

<details>
<summary>Related notes</summary>

[C026](../cards-02.md#card-5) · [C181](../cards-09.md#card-17) · [C280](../cards-15.md#card-16) · [C287](../cards-16.md#card-3) · [C350](../cards-19.md#card-6) · [C451](../cards-24.md#card-7) · [C486](../cards-26.md#card-2) · [C546](../cards-29.md#card-2) · [C757](../cards-41.md#card-13) · [C869](../cards-47.md#card-5) · [C871](../cards-47.md#card-7) · [C872](../cards-47.md#card-8) · [PDF 00 · p. 567](../source-00-9.md#page-567) · [PDF 00 · p. 566](../source-00-9.md#page-566) · [PDF 00 · p. 38](../source-00-1.md#page-38) · [PDF 00 · p. 39](../source-00-1.md#page-39)

</details>

[Back to questions](#services-and-dns)

## Exercise 4

**Route HTTP and metrics through one Service using named ports.**

<details>
<summary>Show solution</summary>

Give each port a unique name. Named targets must match the corresponding container ports.

```yaml
ports:
  - name: http
    port: 80
    targetPort: web
  - name: metrics
    port: 9090
    targetPort: stats
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 570](../source-00-9.md#page-570) · [PDF 00 · p. 40](../source-00-1.md#page-40) · [PDF 00 · p. 177](../source-00-3.md#page-177) · [PDF 00 · p. 570](../source-00-9.md#page-570)

</details>

[Back to questions](#services-and-dns)

## Exercise 5

**DNS works but the client gets connection refused. Compare the Pod and Service paths.**

<details>
<summary>Show solution</summary>

Test the backend IP on its listening port and the Service on its published port. If localhost alone works, check the bind address. Refusal alone does not identify a unique cause.

```bash
kubectl get pod shop -o wide
kubectl exec client -- wget -T 3 -O- http://shop:8080
kubectl exec shop -- wget -O- http://127.0.0.1:80
```

</details>

<details>
<summary>Related notes</summary>

[C093](../cards-05.md#card-9) · [C094](../cards-05.md#card-10) · [C127](../cards-07.md#card-3) · [C210](../cards-12.md#card-6) · [C329](../cards-18.md#card-5) · [C881](../cards-47.md#card-17) · [PDF 00 · p. 232](../source-00-4.md#page-232) · [PDF 00 · p. 233](../source-00-4.md#page-233) · [PDF 00 · p. 234](../source-00-4.md#page-234) · [PDF 00 · p. 257](../source-00-4.md#page-257)

</details>

[Back to questions](#services-and-dns)

## Exercise 6

**Separate a timeout from a DNS failure using a real client.**

<details>
<summary>Show solution</summary>

Resolve the name first. Compare a bounded HTTP request by name with one by IP. If both time out, inspect policies, endpoints and routing.

```bash
kubectl exec client -- nslookup shop
kubectl exec client -- wget -T 3 -O- http://shop:8080
```

</details>

<details>
<summary>Related notes</summary>

[C142](../cards-07.md#card-18) · [C272](../cards-15.md#card-8) · [C330](../cards-18.md#card-6) · [C352](../cards-19.md#card-8) · [C387](../cards-21.md#card-3) · [C433](../cards-23.md#card-9) · [C461](../cards-24.md#card-17) · [PDF 00 · p. 573](../source-00-9.md#page-573) · [PDF 00 · p. 568](../source-00-9.md#page-568) · [PDF 00 · p. 267](../source-00-5.md#page-267) · [PDF 00 · p. 370](../source-00-6.md#page-370)

</details>

[Back to questions](#services-and-dns)

## Exercise 7

**Resolve shop from a different namespace and distinguish a typo from a DNS outage.**

<details>
<summary>Show solution</summary>

Use the namespace-qualified name. Compare with a known Service and inspect resolver configuration if both fail.

```bash
kubectl exec client -- nslookup shop.dev
kubectl exec client -- nslookup kubernetes.default
kubectl exec client -- cat /etc/resolv.conf
```

</details>

<details>
<summary>Related notes</summary>

[C027](../cards-02.md#card-6) · [C050](../cards-03.md#card-6) · [C211](../cards-12.md#card-7) · [C271](../cards-15.md#card-7) · [C336](../cards-18.md#card-12) · [C432](../cards-23.md#card-8) · [C481](../cards-25.md#card-17) · [C873](../cards-47.md#card-9) · [C874](../cards-47.md#card-10) · [C875](../cards-47.md#card-11) · [C876](../cards-47.md#card-12) · [C877](../cards-47.md#card-13) · [PDF 00 · p. 569](../source-00-9.md#page-569) · [PDF 00 · p. 568](../source-00-9.md#page-568) · [PDF 00 · p. 316](../source-00-5.md#page-316) · [PDF 00 · p. 62](../source-00-1.md#page-62)

</details>

[Back to questions](#services-and-dns)

## Exercise 8

**Choose ClusterIP, NodePort or LoadBalancer for three access requirements.**

<details>
<summary>Show solution</summary>

Use ClusterIP for in-cluster access, NodePort for a reachable node address and assigned port, or LoadBalancer for a supported external balancer. Inspect allocation before testing.

```bash
kubectl get svc -o wide
kubectl get svc shop -o jsonpath='{.spec.ports[*].nodePort}'
```

</details>

<details>
<summary>Related notes</summary>

[C049](../cards-03.md#card-5) · [C197](../cards-10.md#card-13) · [C870](../cards-47.md#card-6) · [C879](../cards-47.md#card-15) · [PDF 00 · p. 566](../source-00-9.md#page-566) · [PDF 00 · p. 565](../source-00-9.md#page-565) · [PDF 00 · p. 564](../source-00-9.md#page-564) · [PDF 00 · p. 196](../source-00-4.md#page-196)

</details>

[Back to questions](#services-and-dns)

## Exercise 9

**Test a Service from your laptop without changing its type.**

<details>
<summary>Show solution</summary>

Leave the tunnel running and query localhost in another terminal. Port forwarding bypasses the normal client network path.

```bash
kubectl port-forward svc/shop 18080:8080
# In a second terminal
curl http://localhost:18080
```

</details>

<details>
<summary>Related notes</summary>

[C070](../cards-04.md#card-6) · [C537](../cards-28.md#card-13) · [PDF 00 · p. 214](../source-00-4.md#page-214) · [PDF 00 · p. 536](../source-00-9.md#page-536)

</details>

[Back to questions](#services-and-dns)

## Exercise 10

**Compare DNS answers for an ordinary and a headless Service.**

<details>
<summary>Show solution</summary>

An ordinary ClusterIP Service resolves to a virtual IP. A headless Service can return backend addresses. Inspect clusterIP and compare the answers.

```bash
kubectl get svc shop db
kubectl exec client -- nslookup shop
kubectl exec client -- nslookup db
```

</details>

<details>
<summary>Related notes</summary>

[C865](../cards-47.md#card-1) · [C878](../cards-47.md#card-14) · [PDF 00 · p. 563](../source-00-9.md#page-563) · [PDF 00 · p. 43](../source-00-1.md#page-43) · [PDF 00 · p. 65](../source-00-1.md#page-65) · [PDF 00 · p. 737](../source-00-12.md#page-737)

</details>

[Back to questions](#services-and-dns)

## Exercise 11

**Map the ports in a request to foo:6262 backed by two Pods listening on 8080. Which object creates replacement Pods?**

<details>
<summary>Show solution</summary>

The Service forwards from 6262 to backend port 8080. The Deployment manages ReplicaSets, which reconcile Pods. Compare the stable address with the backend IPs.

```bash
kubectl expose deployment foo --port=6262 --target-port=8080
kubectl get svc foo
kubectl get endpointslice -l kubernetes.io/service-name=foo -o wide
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 38](../source-00-1.md#page-38) · [PDF 00 · p. 39](../source-00-1.md#page-39) · [PDF 00 · p. 40](../source-00-1.md#page-40) · [PDF 00 · p. 41](../source-00-1.md#page-41)

</details>

[Back to questions](#services-and-dns)

[Next topic →](networking.md)
