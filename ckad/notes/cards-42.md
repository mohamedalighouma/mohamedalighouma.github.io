[← Study index](README.md) · [All cards](patterns.md)

# NetworkPolicy

- [821 · NETWORKPOLICY IS A FIREWALL](#card-1)
- [822 · DEFAULT KUBERNETES NETWORKING](#card-2)
- [823 · THE MOST IMPORTANT NETWORKPOLICY RULE](#card-3)
- [824 · PODSELECTOR IS EVERYTHING](#card-4)
- [825 · INGRESS VS EGRESS](#card-5)
- [826 · DEFAULT DENY PATTERN](#card-6)
- [827 · ALLOW FROM SPECIFIC PODS](#card-7)
- [828 · NAMESPACESELECTOR CONFUSION](#card-8)
- [829 · NETWORKPOLICY DEBUG FLOW](#card-9)
- [830 · TESTING NETWORKPOLICIES](#card-10)
- [831 · DNS BREAKAGE IS EXTREMELY COMMON](#card-11)
- [832 · ALLOW DNS RULE](#card-12)
- [833 · NETWORKPOLICY REQUIRES CNI SUPPORT](#card-13)
- [834 · EMPTY ENDPOINTS ≠ NETWORKPOLICY](#card-14)
- [835 · MULTIPLE POLICIES STACK](#card-15)
- [836 · FASTEST NETWORKPOLICY TROUBLESHOOTING MINDSET](#card-16)
- [837 · MOST COMMON NETWORKPOLICY EXAM TRAPS](#card-17)
- [838 · VERIFYING LABELS IS MANDATORY](#card-18)
- [839 · FASTEST NETWORKPOLICY VERIFICATION FLOW](#card-19)
- [840 · THE BIGGEST NETWORKPOLICY SECRET](#card-20)

## Card 1

**821 · NETWORKPOLICY IS A FIREWALL**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE ROLE
Controls:
which Pods can communicate

HUGE RULE
Policies are:
allow lists
NOT deny lists.
~~~~

[Source · page 228](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=228)

</details>


## Card 2

**822 · DEFAULT KUBERNETES NETWORKING**

<details>
<summary>Show notes</summary>

~~~~text
Critical insight.

HUGE DEFAULT
Without policies:
all Pods can talk to all Pods

HUGE RESULT
NetworkPolicy changes default behavior.
~~~~

[Source · page 228](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=228)

</details>


## Card 3

**823 · THE MOST IMPORTANT NETWORKPOLICY RULE**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE RULE
Once a Pod is selected by ANY NetworkPolicy:
only explicitly allowed traffic works

HUGE RESULT
Unexpected blocked traffic.
~~~~

[Source · page 228](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=228)

</details>


## Card 4

**824 · PODSELECTOR IS EVERYTHING**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST exam truths.

HUGE RULE
Policies apply ONLY to Pods matching:
            podSelector:

HUGE TRAP
Selector matches nothing.

HUGE CHECK
            k get pods --show-labels
~~~~

[Source · page 228](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=228)

</details>


## Card 5

**825 · INGRESS VS EGRESS**

<details>
<summary>Show notes</summary>

~~~~text
Critical distinction.

HUGE DIFFERENCE
ingress = incoming traffic
egress = outgoing traffic

HUGE TRAP
Candidates reverse them constantly.
~~~~

[Source · page 229](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=229)

</details>


## Card 6

**826 · DEFAULT DENY PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
            podSelector: {}
            policyTypes:
- Ingress

HUGE RESULT
All ingress traffic denied.
~~~~

[Source · page 229](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=229)

</details>


## Card 7

**827 · ALLOW FROM SPECIFIC PODS**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
            from:
            - podSelector:
matchLabels:
access: allowed

HUGE RESULT
Only labeled Pods may connect.
~~~~

[Source · page 229](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=229)

</details>


## Card 8

**828 · NAMESPACESELECTOR CONFUSION**

<details>
<summary>Show notes</summary>

~~~~text
Common trap.

HUGE DIFFERENCE
          podSelector = Pods
namespaceSelector = namespaces

HUGE RESULT
Wrong scope = broken policy.
~~~~

[Source · page 229](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=229)

</details>


## Card 9

**829 · NETWORKPOLICY DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

FLOW
          k describe netpol
          k get pods --show-labels
          k exec

HUGE BENEFIT
Fast policy visibility.
~~~~

[Source · page 230](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=230)

</details>


## Card 10

**830 · TESTING NETWORKPOLICIES**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

DEBUG POD
          k run test --rm -it \
--image=busybox -- sh

TEST
          wget
          curl

HUGE BENEFIT
Real connectivity validation.
~~~~

[Source · page 230](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=230)

</details>


## Card 11

**831 · DNS BREAKAGE IS EXTREMELY COMMON**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST traps.

HUGE REALITY
Egress policies often accidentally block:
DNS

HUGE RESULT
Everything appears broken.

HUGE CHECK
          nslookup kubernetes.default
~~~~

[Source · page 230](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=230)

</details>


## Card 12

**832 · ALLOW DNS RULE**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE REQUIREMENT
Need port:
53

HUGE PROTOCOLS
UDP
TCP
~~~~

[Source · page 230](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=230)

</details>


## Card 13

**833 · NETWORKPOLICY REQUIRES CNI SUPPORT**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE REALITY
Not all CNIs support NetworkPolicies.

HUGE CHECK
         k get pods -n kube-system

COMMON SUPPORTED CNIs
Calico
Cilium

HUGE TRAP
Flannel alone does NOT enforce policies.
~~~~

[Source · page 231](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=231)

</details>


## Card 14

**834 · EMPTY ENDPOINTS ≠ NETWORKPOLICY**

<details>
<summary>Show notes</summary>

~~~~text
Important distinction.

HUGE RULE
Before blaming NetworkPolicy:
verify Service endpoints

HUGE CHECK
         k get endpoints
~~~~

[Source · page 231](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=231)

</details>


## Card 15

**835 · MULTIPLE POLICIES STACK**

<details>
<summary>Show notes</summary>

~~~~text
Important concept.

HUGE RULE
Policies combine additively.

HUGE RESULT
Traffic allowed only if ANY policy permits it.
~~~~

[Source · page 231](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=231)

</details>


## Card 16

**836 · FASTEST NETWORKPOLICY TROUBLESHOOTING MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

THINK
Which Pod?
Which direction?
Which labels?
Which ports?
~~~~

[Source · page 232](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=232)

</details>


## Card 17

**837 · MOST COMMON NETWORKPOLICY EXAM TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
selector mismatch
DNS blocked
ingress/egress confusion
wrong labels
~~~~

[Source · page 232](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=232)

</details>


## Card 18

**838 · VERIFYING LABELS IS MANDATORY**

<details>
<summary>Show notes</summary>

~~~~text
Critical habit.

HUGE COMMAND
            k get pods --show-labels

HUGE REALITY
Most policy failures are:
label mismatches
~~~~

[Source · page 232](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=232)

</details>


## Card 19

**839 · FASTEST NETWORKPOLICY VERIFICATION FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Elite exam habit.

FLOW
            k describe netpol
            k get pods --show-labels
            nslookup
            wget
~~~~

[Source · page 232](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=232)

</details>


## Card 20

**840 · THE BIGGEST NETWORKPOLICY SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD NetworkPolicy problems are NOT advanced networking.
They are usually:
wrong labels
DNS blocked
selector mismatch
wrong direction
The strongest candidates think in:
traffic flows
~~~~

[Source · page 232](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=232)

</details>
