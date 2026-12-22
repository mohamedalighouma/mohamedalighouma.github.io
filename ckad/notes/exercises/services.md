[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Services and DNS

[Connect workloads · Practice this topic](https://mohamedalighouma.github.io/ckad/cards/#services) · [All study paths](../patterns.md)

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

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-1)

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

- [C004 · MOST COMMON REAL PROBLEM](../cards-01.md#card-4)
- [C092 · POD CAN’T CONNECT TO SERVICE](../cards-05.md#card-8)
- [C113 · THE MOST IMPORTANT SERVICE DEBUGGING FLOW](../cards-06.md#card-9)
- [C118 · IF YOU SEE “” IN ENDPOINTS](../cards-06.md#card-14)
- [C139 · THE “SERVICE BROKEN” REFLEX](../cards-07.md#card-15)
- [C161 · “FIX THE BROKEN SERVICE”](../cards-08.md#card-17)
- [C180 · SERVICE SELECTOR ≠ POD LABELS](../cards-09.md#card-16)
- [C209 · IF SERVICE EXISTS BUT APP FAILS](../cards-12.md#card-5)
- [C228 · THE “ENDPOINTS TELL THE TRUTH” RULE](../cards-13.md#card-4)
- [C239 · THE “SERVICE ISSUE = ENDPOINTS” RULE](../cards-13.md#card-15)
- [C246 · “FIX A SERVICE”](../cards-14.md#card-2)
- [C267 · k get endpoints = THE SERVICE TRUTH](../cards-15.md#card-3)
- [C314 · USE k get endpoints CONSTANTLY](../cards-17.md#card-10)
- [C328 · SERVICE EXISTS BUT NO TRAFFIC](../cards-18.md#card-4)
- [C335 · NO ENDPOINTS](../cards-18.md#card-11)
- [C346 · THE “SERVICE EXISTS” TRAP](../cards-19.md#card-2)
- [C386 · SERVICE DEBUG FLOW](../cards-21.md#card-2)
- [C411 · FORGETTING ENDPOINTS](../cards-22.md#card-7)
- [C430 · CHECK ENDPOINTS AUTOMATICALLY](../cards-23.md#card-6)
- [C465 · “FIX THE BROKEN SERVICE”](../cards-25.md#card-1)
- [C485 · SERVICE SELECTOR DOES NOT MATCH POD LABELS](../cards-26.md#card-1)
- [C679 · ENDPOINTS REVEAL SERVICE TRUTH](../cards-37.md#card-15)
- [C778 · EMPTY ENDPOINTS ≠ NETWORKPOLICY](../cards-42.md#card-14)
- [C866 · THE MOST IMPORTANT SERVICE COMMAND](../cards-47.md#card-2)
- [C867 · EMPTY ENDPOINTS = HUGE PROBLEM](../cards-47.md#card-3)
- [C868 · SELECTOR MISMATCH = MOST COMMON SERVICE FAILURE](../cards-47.md#card-4)
- [C880 · SERVICE DEBUG FLOW](../cards-47.md#card-16)
- [C882 · FASTEST SERVICE TROUBLESHOOTING MINDSET](../cards-47.md#card-18)
- [C883 · MOST COMMON SERVICE/DNS EXAM TRAPS](../cards-47.md#card-19)
- [C884 · THE BIGGEST SERVICE SECRET](../cards-47.md#card-20)

[PDF 00 · p. 567](../source-00-9.md#page-567) · [PDF 00 · p. 564](../source-00-9.md#page-564) · [PDF 00 · p. 563](../source-00-9.md#page-563) · [PDF 00 · p. 313](../source-00-5.md#page-313)

</details>

[Back to questions](#services-and-dns)

## Exercise 2

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-2)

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

- [C082 · WRONG LABELS](../cards-04.md#card-18)
- [C158 · THE “LABELS ARE EVERYTHING” RULE](../cards-08.md#card-14)
- [C227 · THE “LABELS FIRST” RULE](../cards-13.md#card-3)
- [C270 · k get pods --show-labels](../cards-15.md#card-6)
- [C286 · LABEL TYPO](../cards-16.md#card-2)
- [C351 · THE “LABEL MISMATCH” TRAP](../cards-19.md#card-7)
- [C380 · THE “SERVICE SELECTOR” PATTERN](../cards-20.md#card-16)
- [C427 · SEE LABELS FAST](../cards-23.md#card-3)
- [C450 · THE GRADER CHECKS LABEL MATCHING](../cards-24.md#card-6)
- [C680 · ALWAYS CHECK LABELS](../cards-37.md#card-16)

[PDF 00 · p. 570](../source-00-9.md#page-570) · [PDF 00 · p. 312](../source-00-5.md#page-312) · [PDF 00 · p. 116](../source-00-2.md#page-116) · [PDF 00 · p. 136](../source-00-3.md#page-136)

</details>

[Back to questions](#services-and-dns)

## Exercise 3

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-3)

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

- [C026 · SERVICE EXISTS BUT NO TRAFFIC](../cards-02.md#card-5)
- [C181 · WRONG targetPort](../cards-09.md#card-17)
- [C280 · k get svc](../cards-15.md#card-16)
- [C287 · WRONG targetPort](../cards-16.md#card-3)
- [C350 · THE “PORT CONFUSION” TRAP](../cards-19.md#card-6)
- [C451 · THE GRADER CHECKS PORT CONNECTIVITY](../cards-24.md#card-7)
- [C486 · WRONG targetPort](../cards-26.md#card-2)
- [C546 · PORT EXPOSURE PATTERN](../cards-29.md#card-2)
- [C757 · WRONG TARGETPORT BREAKS INGRESS](../cards-41.md#card-13)
- [C869 · TARGETPORT VS PORT CONFUSION](../cards-47.md#card-5)
- [C871 · FAST SERVICE CREATION](../cards-47.md#card-7)
- [C872 · VERIFY SERVICE PORTS](../cards-47.md#card-8)

[PDF 00 · p. 567](../source-00-9.md#page-567) · [PDF 00 · p. 566](../source-00-9.md#page-566) · [PDF 00 · p. 38](../source-00-1.md#page-38) · [PDF 00 · p. 39](../source-00-1.md#page-39)

</details>

[Back to questions](#services-and-dns)

## Exercise 4

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-4)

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

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-5)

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

- [C093 · POD CAN RESOLVE DNS BUT CONNECTION REFUSED](../cards-05.md#card-9)
- [C094 · APP WORKS LOCALLY BUT NOT THROUGH SERVICE](../cards-05.md#card-10)
- [C127 · IF SERVICE EXISTS BUT CONNECTION REFUSED](../cards-07.md#card-3)
- [C210 · IF CONNECTION REFUSED](../cards-12.md#card-6)
- [C329 · CONNECTION REFUSED](../cards-18.md#card-5)
- [C881 · SERVICES DO NOT CHECK APP HEALTH](../cards-47.md#card-17)

[PDF 00 · p. 232](../source-00-4.md#page-232) · [PDF 00 · p. 233](../source-00-4.md#page-233) · [PDF 00 · p. 234](../source-00-4.md#page-234) · [PDF 00 · p. 257](../source-00-4.md#page-257)

</details>

[Back to questions](#services-and-dns)

## Exercise 6

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-6)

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

- [C142 · THE “NETWORK BROKEN” REFLEX](../cards-07.md#card-18)
- [C272 · wget = THE CONNECTIVITY TEST](../cards-15.md#card-8)
- [C330 · TIMEOUT](../cards-18.md#card-6)
- [C352 · THE “DNS VS NETWORK” TRAP](../cards-19.md#card-8)
- [C387 · NETWORK DEBUG FLOW](../cards-21.md#card-3)
- [C433 · TEST CONNECTIVITY AUTOMATICALLY](../cards-23.md#card-9)
- [C461 · THE GRADER CHECKS DNS/NETWORKING](../cards-24.md#card-17)

[PDF 00 · p. 573](../source-00-9.md#page-573) · [PDF 00 · p. 568](../source-00-9.md#page-568) · [PDF 00 · p. 267](../source-00-5.md#page-267) · [PDF 00 · p. 370](../source-00-6.md#page-370)

</details>

[Back to questions](#services-and-dns)

## Exercise 7

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-7)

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

- [C027 · DNS NOT WORKING](../cards-02.md#card-6)
- [C050 · POD CANNOT RESOLVE SERVICE NAME](../cards-03.md#card-6)
- [C211 · IF DNS FAILS](../cards-12.md#card-7)
- [C271 · nslookup = THE DNS TEST](../cards-15.md#card-7)
- [C336 · DNS FAILS](../cards-18.md#card-12)
- [C432 · TEST DNS AUTOMATICALLY](../cards-23.md#card-8)
- [C481 · “DEBUG DNS”](../cards-25.md#card-17)
- [C873 · DNS INSIDE KUBERNETES](../cards-47.md#card-9)
- [C874 · DNS TESTING](../cards-47.md#card-10)
- [C875 · DNS FAILURES ARE VERY COMMON](../cards-47.md#card-11)
- [C876 · SERVICE NAME TYPO TRAP](../cards-47.md#card-12)
- [C877 · CROSS-NAMESPACE DNS](../cards-47.md#card-13)

[PDF 00 · p. 569](../source-00-9.md#page-569) · [PDF 00 · p. 568](../source-00-9.md#page-568) · [PDF 00 · p. 316](../source-00-5.md#page-316) · [PDF 00 · p. 62](../source-00-1.md#page-62)

</details>

[Back to questions](#services-and-dns)

## Exercise 8

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-8)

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

- [C049 · SERVICE WORKS INSIDE CLUSTER BUT NOT OUTSIDE](../cards-03.md#card-5)
- [C197 · WRONG SERVICE TYPE](../cards-10.md#card-13)
- [C870 · SERVICE TYPES](../cards-47.md#card-6)
- [C879 · NODEPORT TRAPS](../cards-47.md#card-15)

[PDF 00 · p. 566](../source-00-9.md#page-566) · [PDF 00 · p. 565](../source-00-9.md#page-565) · [PDF 00 · p. 564](../source-00-9.md#page-564) · [PDF 00 · p. 196](../source-00-4.md#page-196)

</details>

[Back to questions](#services-and-dns)

## Exercise 9

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-9)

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

- [C070 · PORT FORWARDING QUESTIONS](../cards-04.md#card-6)
- [C537 · PORT FORWARDING](../cards-28.md#card-13)

[PDF 00 · p. 214](../source-00-4.md#page-214) · [PDF 00 · p. 536](../source-00-9.md#page-536)

</details>

[Back to questions](#services-and-dns)

## Exercise 10

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-10)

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

- [C865 · SERVICE = STABLE NETWORK ACCESS](../cards-47.md#card-1)
- [C878 · HEADLESS SERVICES](../cards-47.md#card-14)

[PDF 00 · p. 563](../source-00-9.md#page-563) · [PDF 00 · p. 43](../source-00-1.md#page-43) · [PDF 00 · p. 65](../source-00-1.md#page-65) · [PDF 00 · p. 737](../source-00-12.md#page-737)

</details>

[Back to questions](#services-and-dns)

## Exercise 11

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#services-11)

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

[Choose another topic](../patterns.md)
