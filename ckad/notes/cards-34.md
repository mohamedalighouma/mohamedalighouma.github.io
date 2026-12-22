[← Study index](README.md) · [All cards](patterns.md)

# RBAC and identity

- [661 · SERVICEACCOUNT = IDENTITY](#card-1)
- [662 · RBAC = AUTHORIZATION](#card-2)
- [663 · ROLE VS CLUSTERROLE](#card-3)
- [664 · ROLEBINDING VS CLUSTERROLEBINDING](#card-4)
- [665 · THE MOST IMPORTANT RBAC COMMAND](#card-5)
- [666 · ROLE PATTERN](#card-6)
- [667 · ROLEBINDING PATTERN](#card-7)
- [668 · THE BIGGEST RBAC TRAP](#card-8)
- [669 · SERVICEACCOUNT IN POD SPEC](#card-9)
- [670 · RBAC DEBUG FLOW](#card-10)
- [671 · COMMON VERBS](#card-11)
- [672 · API GROUP CONFUSION](#card-12)
- [673 · SECRET ACCESS QUESTIONS](#card-13)
- [674 · CLUSTERROLE REUSE](#card-14)
- [675 · TOKEN INSIDE POD](#card-15)
- [676 · CHECK WHICH SA POD USES](#card-16)
- [677 · FORBIDDEN ERRORS](#card-17)
- [678 · LEAST PRIVILEGE PRINCIPLE](#card-18)
- [679 · FASTEST RBAC MINDSET](#card-19)
- [680 · THE BIGGEST RBAC SECRET](#card-20)

## Card 1

**661 · SERVICEACCOUNT = IDENTITY**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE RULE
Pods authenticate to Kubernetes API using:
ServiceAccounts

HUGE DEFAULT
If you don’t specify one:
default ServiceAccount
is used.
~~~~

[Source · page 188](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=188)

</details>


## Card 2

**662 · RBAC = AUTHORIZATION**

<details>
<summary>Show notes</summary>

~~~~text
Critical distinction.

HUGE FLOW
Authentication = who are you?
Authorization = what can you do?

RBAC controls:
verbs + resources
~~~~

[Source · page 188](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=188)

</details>


## Card 3

**663 · ROLE VS CLUSTERROLE**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE DIFFERENCE
Role = namespace
ClusterRole = cluster-wide

HUGE EXAM REALITY
Most CKAD questions use:
Role
~~~~

[Source · page 188](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=188)

</details>


## Card 4

**664 · ROLEBINDING VS CLUSTERROLEBINDING**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE DIFFERENCE
RoleBinding = namespace
ClusterRoleBinding = cluster

HUGE TRAP
Wrong binding type.
~~~~

[Source · page 188](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=188)

</details>


## Card 5

**665 · THE MOST IMPORTANT RBAC COMMAND**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam weapon.

COMMAND
          kubectl auth can-i

EXAMPLES
          kubectl auth can-i get pods
          kubectl auth can-i list secrets \

--as system:serviceaccount:dev:app

HUGE BENEFIT
Immediate permission verification.
~~~~

[Source · page 189](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=189)

</details>


## Card 6

**666 · ROLE PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
          rules:

- apiGroups: [""]
resources: ["pods"]
verbs: ["get","list"]

HUGE MEMORY TRICK
resources = what
verbs = action
~~~~

[Source · page 189](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=189)

</details>


## Card 7

**667 · ROLEBINDING PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
          subjects:

- kind: ServiceAccount
name: app

HUGE RULE
Binding connects:

identity → permissions
~~~~

[Source · page 189](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=189)

</details>


## Card 8

**668 · THE BIGGEST RBAC TRAP**

<details>
<summary>Show notes</summary>

~~~~text
Wrong namespace.

HUGE RULE
ServiceAccounts are:
namespace-scoped

HUGE RESULT
Correct RoleBinding…
wrong namespace…
still fails.
~~~~

[Source · page 190](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=190)

</details>


## Card 9

**669 · SERVICEACCOUNT IN POD SPEC**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
               serviceAccountName: app

HUGE RULE
Without this:
Pod uses default SA
~~~~

[Source · page 190](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=190)

</details>


## Card 10

**670 · RBAC DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

FLOW
               kubectl auth can-i
               k describe role
               k describe rolebinding

HUGE BENEFIT
Finds most RBAC issues quickly.
~~~~

[Source · page 190](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=190)

</details>


## Card 11

**671 · COMMON VERBS**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HIGH-FREQUENCY VERBS
get = read one
list = read many
watch = stream updates
create = create
update = modify
delete = remove

HUGE TRAP
Missing:
list/watch
~~~~

[Source · page 190](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=190)

</details>


## Card 12

**672 · API GROUP CONFUSION**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE RULE
Core resources use:
           apiGroups: [""]

EXAMPLES
pods = ""
services = ""
deployments = apps
~~~~

[Source · page 191](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=191)

</details>


## Card 13

**673 · SECRET ACCESS QUESTIONS**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE REALITY
Secrets are considered:
sensitive

HUGE EXAM PATTERN
Grant read access to:
specific secrets only
~~~~

[Source · page 191](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=191)

</details>


## Card 14

**674 · CLUSTERROLE REUSE**

<details>
<summary>Show notes</summary>

~~~~text
Important concept.

HUGE BENEFIT
ClusterRole can be reused via:
RoleBinding
inside namespaces.
~~~~

[Source · page 191](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=191)

</details>


## Card 15

**675 · TOKEN INSIDE POD**

<details>
<summary>Show notes</summary>

~~~~text
Important concept.

HUGE PATH
           /var/run/secrets/kubernetes.io/serviceaccount

HUGE USE CASE
Pod API authentication.
~~~~

[Source · page 191](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=191)

</details>


## Card 16

**676 · CHECK WHICH SA POD USES**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

COMMAND
           k get pod pod \

-o jsonpath='{.spec.serviceAccountName}'

HUGE BENEFIT
Instant verification.
~~~~

[Source · page 192](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=192)

</details>


## Card 17

**677 · FORBIDDEN ERRORS**

<details>
<summary>Show notes</summary>

~~~~text
One of the BIGGEST clues.

HUGE MEANING
Usually:
RBAC issue

HUGE RESPONSE
Immediately run:
           kubectl auth can-i
~~~~

[Source · page 192](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=192)

</details>


## Card 18

**678 · LEAST PRIVILEGE PRINCIPLE**

<details>
<summary>Show notes</summary>

~~~~text
Very important concept.

HUGE RULE
Grant ONLY:
required permissions

HUGE EXAM BENEFIT
Avoids overcomplicated RBAC.
~~~~

[Source · page 192](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=192)

</details>


## Card 19

**679 · FASTEST RBAC MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

THINK
WHO
can do
WHAT
WHERE

EXAMPLE
WHO = ServiceAccount
WHAT = get/list pods
WHERE = namespace
~~~~

[Source · page 192](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=192)

</details>


## Card 20

**680 · THE BIGGEST RBAC SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD RBAC problems are NOT advanced security theory.
They are usually:
wrong namespace
wrong ServiceAccount
missing verb
wrong binding
The strongest candidates immediately verify permissions using:
        kubectl auth can-i
~~~~

[Source · page 193](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=193)

</details>
