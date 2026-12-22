[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Ingress and policy

- [Trace an Ingress rule from hostname to the serving process.](#exercise-1)
- [An HTTP request by IP returns 404. Test the intended virtual host.](#exercise-2)
- [Investigate 502 or 503 responses with a matching rule.](#exercise-3)
- [Route /store and its children to shop without matching /storefront.](#exercise-4)
- [The Ingress has no address. Check whether a controller handles it.](#exercise-5)
- [Attach a TLS Secret to the shop host.](#exercise-6)
- [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](#exercise-7)
- [Which Pods does a policy select, and which Pods are allowed peers?](#exercise-8)
- [Isolate all Pods for incoming traffic only in a disposable namespace.](#exercise-9)
- [Allow only app=api Pods from namespace frontend to reach app=db on TCP 5432.](#exercise-10)
- [Restore DNS for an egress-isolated client without allowing all destinations.](#exercise-11)
- [Prove an allow rule works and a second client remains blocked.](#exercise-12)
- [Restrict api egress to db Pods on TCP 5432 in the same namespace. Which other traffic will need attention?](#exercise-13)
- [Allow incoming requests from 192.0.2.0/24 except 192.0.2.16/28. What can change the observed source IP?](#exercise-14)

## Exercise 1

**Trace an Ingress rule from hostname to the serving process.**

<details>
<summary>Show solution</summary>

Check controller, class, host, path, backend Service port and ready endpoints. The Ingress backend references the Service port. Controllers may route directly to endpoints.

```bash
kubectl describe ingress shop
kubectl get svc shop -o yaml
kubectl get endpointslice -l kubernetes.io/service-name=shop
```

</details>

<details>
<summary>Related notes</summary>

[C010](../cards-01.md#card-10) · [C063](../cards-03.md#card-19) · [C149](../cards-08.md#card-5) · [C167](../cards-09.md#card-3) · [C240](../cards-13.md#card-16) · [C259](../cards-14.md#card-15) · [C347](../cards-19.md#card-3) · [C391](../cards-21.md#card-7) · [C472](../cards-25.md#card-8) · [C745](../cards-41.md#card-1) · [C746](../cards-41.md#card-2) · [C747](../cards-41.md#card-3) · [C760](../cards-41.md#card-16) · [C761](../cards-41.md#card-17) · [C764](../cards-41.md#card-20) · [PDF 00 · p. 572](../source-00-9.md#page-572) · [PDF 00 · p. 572](../source-00-9.md#page-572) · [PDF 00 · p. 62](../source-00-1.md#page-62) · [PDF 00 · p. 144](../source-00-3.md#page-144)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 2

**An HTTP request by IP returns 404. Test the intended virtual host.**

<details>
<summary>Show solution</summary>

Supply the expected Host header and path. Compare the response with a direct backend request to distinguish routing and application 404s.

```bash
curl -i -H 'Host: shop.example.test' http://192.0.2.10/store
```

</details>

<details>
<summary>Related notes</summary>

[C041](../cards-02.md#card-20) · [C123](../cards-06.md#card-19) · [C198](../cards-10.md#card-14) · [C221](../cards-12.md#card-17) · [C298](../cards-16.md#card-14) · [C339](../cards-18.md#card-15) · [C502](../cards-26.md#card-18) · [C748](../cards-41.md#card-4) · [C751](../cards-41.md#card-7) · [C759](../cards-41.md#card-15) · [C763](../cards-41.md#card-19) · [PDF 00 · p. 189](../source-00-3.md#page-189) · [PDF 00 · p. 255](../source-00-4.md#page-255) · [PDF 00 · p. 279](../source-00-5.md#page-279) · [PDF 00 · p. 306](../source-00-5.md#page-306)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 3

**Investigate 502 or 503 responses with a matching rule.**

<details>
<summary>Show solution</summary>

Check available endpoints, backend port and protocol before changing the route. Exact status behavior depends on the controller.

```bash
kubectl get endpointslice -l kubernetes.io/service-name=shop -o yaml
kubectl exec client -- wget -O- http://shop:8080
```

</details>

<details>
<summary>Related notes</summary>

[C222](../cards-12.md#card-18) · [C340](../cards-18.md#card-16) · [C749](../cards-41.md#card-5) · [C750](../cards-41.md#card-6) · [C756](../cards-41.md#card-12) · [PDF 00 · p. 63](../source-00-1.md#page-63) · [PDF 00 · p. 335](../source-00-6.md#page-335) · [PDF 00 · p. 413](../source-00-7.md#page-413) · [PDF 00 · p. 447](../source-00-7.md#page-447)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 4

**Route /store and its children to shop without matching /storefront.**

<details>
<summary>Show solution</summary>

Use Prefix for path-element matching. Exact would match only the exact path.

```yaml
rules:
  - host: shop.example.test
    http:
      paths:
        - path: /store
          pathType: Prefix
          backend:
            service:
              name: shop
              port:
                number: 8080
```

</details>

<details>
<summary>Related notes</summary>

[C381](../cards-20.md#card-17) · [C752](../cards-41.md#card-8) · [C753](../cards-41.md#card-9) · [PDF 00 · p. 439](../source-00-7.md#page-439) · [PDF 00 · p. 440](../source-00-7.md#page-440) · [PDF 00 · p. 676](../source-00-11.md#page-676) · [PDF 00 · p. 677](../source-00-11.md#page-677)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 5

**The Ingress has no address. Check whether a controller handles it.**

<details>
<summary>Show solution</summary>

Compare spec.ingressClassName with installed classes and inspect controller workload health and events. An API object alone cannot route requests.

```bash
kubectl get ingress,ingressclass
kubectl describe ingress shop
kubectl get pods -A
```

</details>

<details>
<summary>Related notes</summary>

[C281](../cards-15.md#card-17) · [C754](../cards-41.md#card-10) · [C755](../cards-41.md#card-11) · [C762](../cards-41.md#card-18) · [PDF 00 · p. 62](../source-00-1.md#page-62) · [PDF 00 · p. 678](../source-00-11.md#page-678) · [PDF 00 · p. 682](../source-00-11.md#page-682) · [PDF 04 · p. 2](../source-04.md#page-2)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 6

**Attach a TLS Secret to the shop host.**

<details>
<summary>Show solution</summary>

Confirm the Secret is in the Ingress namespace, has type kubernetes.io/tls and a certificate covering the host.

```bash
kubectl get secret shop-tls -o jsonpath='{.type}'
```

```yaml
tls:
  - hosts: [shop.example.test]
    secretName: shop-tls
```

</details>

<details>
<summary>Related notes</summary>

[C758](../cards-41.md#card-14) · [PDF 00 · p. 55](../source-00-1.md#page-55) · [PDF 00 · p. 498](../source-00-8.md#page-498) · [PDF 00 · p. 680](../source-00-11.md#page-680)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 7

**A client is allowed by the server’s ingress rule yet cannot connect. Explain why.**

<details>
<summary>Show solution</summary>

Inspect both client egress and server ingress. Each isolated direction must allow the connection. Reply traffic for an allowed connection is implicitly permitted.

```bash
kubectl get networkpolicy -A
kubectl describe networkpolicy
kubectl get pods --show-labels
```

</details>

<details>
<summary>Related notes</summary>

[C009](../cards-01.md#card-9) · [C062](../cards-03.md#card-18) · [C104](../cards-05.md#card-20) · [C122](../cards-06.md#card-18) · [C150](../cards-08.md#card-6) · [C164](../cards-08.md#card-20) · [C212](../cards-12.md#card-8) · [C341](../cards-18.md#card-17) · [C392](../cards-21.md#card-8) · [C765](../cards-42.md#card-1) · [C766](../cards-42.md#card-2) · [C769](../cards-42.md#card-5) · [C773](../cards-42.md#card-9) · [C780](../cards-42.md#card-16) · [C781](../cards-42.md#card-17) · [C784](../cards-42.md#card-20) · [PDF 00 · p. 571](../source-00-9.md#page-571) · [PDF 00 · p. 11](../source-00-1.md#page-11) · [PDF 00 · p. 20](../source-00-1.md#page-20) · [PDF 00 · p. 143](../source-00-3.md#page-143)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 8

**Which Pods does a policy select, and which Pods are allowed peers?**

<details>
<summary>Show solution</summary>

The top-level selector identifies protected Pods in the policy namespace. Rules select peers. Compare labels at both ends.

```bash
kubectl get netpol db -o yaml
kubectl get pods -l app=db --show-labels
```

</details>

<details>
<summary>Related notes</summary>

[C190](../cards-10.md#card-6) · [C492](../cards-26.md#card-8) · [C767](../cards-42.md#card-3) · [C768](../cards-42.md#card-4) · [C782](../cards-42.md#card-18) · [PDF 00 · p. 20](../source-00-1.md#page-20) · [PDF 00 · p. 143](../source-00-3.md#page-143) · [PDF 00 · p. 208](../source-00-4.md#page-208) · [PDF 00 · p. 300](../source-00-5.md#page-300)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 9

**Isolate all Pods for incoming traffic only in a disposable namespace.**

<details>
<summary>Show solution</summary>

A policy with an empty Pod selector and no ingress rules allows no incoming connections by itself. Existing allow rules still contribute.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: {name: deny-incoming}
spec:
  podSelector: {}
  policyTypes: [Ingress]
```

</details>

<details>
<summary>Related notes</summary>

[C770](../cards-42.md#card-6) · [PDF 00 · p. 12](../source-00-1.md#page-12) · [PDF 00 · p. 13](../source-00-1.md#page-13) · [PDF 00 · p. 14](../source-00-1.md#page-14) · [PDF 00 · p. 15](../source-00-1.md#page-15)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 10

**Allow only app=api Pods from namespace frontend to reach app=db on TCP 5432.**

<details>
<summary>Show solution</summary>

Place both peer selectors in the same list item for AND. Separate entries mean OR. Check other policies for broader grants.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: {name: db-from-api}
spec:
  podSelector: {matchLabels: {app: db}}
  policyTypes: [Ingress]
  ingress:
    - from:
        - namespaceSelector:
            matchLabels: {kubernetes.io/metadata.name: frontend}
          podSelector:
            matchLabels: {app: api}
      ports:
        - {protocol: TCP, port: 5432}
```

</details>

<details>
<summary>Related notes</summary>

[C253](../cards-14.md#card-9) · [C379](../cards-20.md#card-15) · [C454](../cards-24.md#card-10) · [C471](../cards-25.md#card-7) · [C771](../cards-42.md#card-7) · [C772](../cards-42.md#card-8) · [PDF 00 · p. 11](../source-00-1.md#page-11) · [PDF 00 · p. 12](../source-00-1.md#page-12) · [PDF 00 · p. 13](../source-00-1.md#page-13) · [PDF 00 · p. 14](../source-00-1.md#page-14)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 11

**Restore DNS for an egress-isolated client without allowing all destinations.**

<details>
<summary>Show solution</summary>

Verify actual resolver addresses and DNS Pod labels first. This example assumes CoreDNS with the shown labels. Node-local DNS may need a different rule.

```yaml
egress:
  - to:
      - namespaceSelector:
          matchLabels: {kubernetes.io/metadata.name: kube-system}
        podSelector:
          matchLabels: {k8s-app: kube-dns}
    ports:
      - {protocol: UDP, port: 53}
      - {protocol: TCP, port: 53}
```

</details>

<details>
<summary>Related notes</summary>

[C081](../cards-04.md#card-17) · [C191](../cards-10.md#card-7) · [C238](../cards-13.md#card-14) · [C297](../cards-16.md#card-13) · [C357](../cards-19.md#card-13) · [C493](../cards-26.md#card-9) · [C775](../cards-42.md#card-11) · [C776](../cards-42.md#card-12) · [PDF 00 · p. 18](../source-00-1.md#page-18) · [PDF 00 · p. 164](../source-00-3.md#page-164) · [PDF 00 · p. 178](../source-00-3.md#page-178) · [PDF 00 · p. 223](../source-00-4.md#page-223)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 12

**Prove an allow rule works and a second client remains blocked.**

<details>
<summary>Show solution</summary>

Test from both identities. If both succeed, check for overlapping additive policies, matching labels and CNI enforcement support.

```bash
kubectl exec allowed -- wget -T 3 -O- http://shop
kubectl exec blocked -- wget -T 3 -O- http://shop
kubectl get netpol -o yaml
```

</details>

<details>
<summary>Related notes</summary>

[C774](../cards-42.md#card-10) · [C777](../cards-42.md#card-13) · [C779](../cards-42.md#card-15) · [C783](../cards-42.md#card-19) · [PDF 00 · p. 571](../source-00-9.md#page-571) · [PDF 00 · p. 118](../source-00-2.md#page-118) · [PDF 00 · p. 143](../source-00-3.md#page-143) · [PDF 00 · p. 688](../source-00-11.md#page-688)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 13

**Restrict api egress to db Pods on TCP 5432 in the same namespace. Which other traffic will need attention?**

<details>
<summary>Show solution</summary>

This example isolates only egress for api. Add the separate DNS rule if the client resolves names. Check database ingress independently.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: {name: api-to-db}
spec:
  podSelector: {matchLabels: {app: api}}
  policyTypes: [Egress]
  egress:
    - to:
        - podSelector: {matchLabels: {app: db}}
      ports: [{protocol: TCP, port: 5432}]
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 19](../source-00-1.md#page-19) · [PDF 00 · p. 11](../source-00-1.md#page-11) · [PDF 00 · p. 12](../source-00-1.md#page-12) · [PDF 00 · p. 13](../source-00-1.md#page-13)

</details>

[Back to questions](#ingress-and-policy)

## Exercise 14

**Allow incoming requests from 192.0.2.0/24 except 192.0.2.16/28. What can change the observed source IP?**

<details>
<summary>Show solution</summary>

Use ipBlock for the external range. Load balancers or node source address translation can change the address the policy sees.

```yaml
ingress:
  - from:
      - ipBlock:
          cidr: 192.0.2.0/24
          except: [192.0.2.16/28]
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 17](../source-00-1.md#page-17)

</details>

[Back to questions](#ingress-and-policy)

[Next topic →](probes.md)
