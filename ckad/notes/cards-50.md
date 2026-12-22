[← Study index](README.md) · [All cards](patterns.md)

# Security contexts

- [981 · SECURITYCONTEXT CONTROLS PRIVILEGES](#card-1)
- [982 · POD VS CONTAINER SECURITYCONTEXT](#card-2)
- [983 · RUNASUSER](#card-3)
- [984 · PERMISSION DENIED ERRORS](#card-4)
- [985 · FSGROUP](#card-5)
- [986 · READONLYROOTFILESYSTEM](#card-6)
- [987 · CAPABILITIES](#card-7)
- [988 · PRIVILEGED CONTAINERS](#card-8)
- [989 · FAST SECURITY DEBUG FLOW](#card-9)
- [990 · CHECK CONTAINER USER](#card-10)
- [991 · VOLUME PERMISSION FAILURES](#card-11)
- [992 · ROOT VS NON-ROOT](#card-12)
- [993 · ALLOWPRIVILEGEESCALATION](#card-13)
- [994 · SECURE EXAM MINDSET](#card-14)
- [995 · YAML INDENTATION TRAPS](#card-15)
- [996 · EXEC INTO CONTAINER IS CRITICAL](#card-16)
- [997 · FASTEST SECURITY TROUBLESHOOTING MINDSET](#card-17)
- [998 · MOST COMMON SECURITYCONTEXT EXAM TRAPS](#card-18)
- [999 · BIGGEST SECURITYCONTEXT EXAM PATTERN](#card-19)
- [1000 · THE BIGGEST SECURITYCONTEXT SECRET](#card-20)

## Card 1

**981 · SECURITYCONTEXT CONTROLS PRIVILEGES**

<details>
<summary>Show notes</summary>

~~~~text
Core concept.

HUGE ROLE
          Defines:

how container runs

HUGE EXAMPLES
runAsUser
fsGroup
capabilities
readOnlyRootFilesystem
~~~~

[Source · page 270](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=270)

</details>


## Card 2

**982 · POD VS CONTAINER SECURITYCONTEXT**

<details>
<summary>Show notes</summary>

~~~~text
Critical distinction.

HUGE DIFFERENCE
Pod = all containers
Container = one container

HUGE TRAP
Wrong placement in YAML.
~~~~

[Source · page 270](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=270)

</details>


## Card 3

**983 · RUNASUSER**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE PURPOSE
Run container as specific UID.

PATTERN
          securityContext:
          runAsUser: 1000

HUGE RESULT
Container avoids root.
~~~~

[Source · page 270](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=270)

</details>


## Card 4

**984 · PERMISSION DENIED ERRORS**

<details>
<summary>Show notes</summary>

~~~~text
VERY HIGH frequency.

HUGE SYMPTOMS
permission denied
cannot write
access refused

HUGE ROOT CAUSES
wrong UID
wrong fsGroup
read-only mount
~~~~

[Source · page 271](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=271)

</details>


## Card 5

**985 · FSGROUP**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE ROLE
Controls shared volume group ownership.

PATTERN
         securityContext:
         fsGroup: 2000

HUGE BENEFIT
Containers can write to mounted volumes.
~~~~

[Source · page 271](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=271)

</details>


## Card 6

**986 · READONLYROOTFILESYSTEM**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE PURPOSE
Prevent root filesystem writes.

PATTERN
         readOnlyRootFilesystem: true

HUGE TRAP
         Apps trying to write:

/tmp
/logs
/cache
~~~~

[Source · page 271](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=271)

</details>


## Card 7

**987 · CAPABILITIES**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

HUGE ROLE
Grant Linux kernel privileges.

PATTERN
         capabilities:
         add:
- NET_ADMIN

HUGE USE CASES
NET_ADMIN
SYS_TIME
~~~~

[Source · page 271](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=271)

</details>


## Card 8

**988 · PRIVILEGED CONTAINERS**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE PATTERN
         privileged: true

HUGE REALITY
Container gets near-host access.

HUGE SECURITY RISK
Avoid unless required.
~~~~

[Source · page 272](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=272)

</details>


## Card 9

**989 · FAST SECURITY DEBUG FLOW**

<details>
<summary>Show notes</summary>

~~~~text
Critical exam reflex.

FLOW
         k describe pod
         k logs
         k exec

id
ls -l

HUGE BENEFIT
Finds permission issues quickly.
~~~~

[Source · page 272](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=272)

</details>


## Card 10

**990 · CHECK CONTAINER USER**

<details>
<summary>Show notes</summary>

~~~~text
Very important.

COMMAND
id
inside container.

HUGE BENEFIT
Shows active UID/GID.
~~~~

[Source · page 272](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=272)

</details>


## Card 11

**991 · VOLUME PERMISSION FAILURES**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE SYMPTOMS
app cannot write
startup failure

HUGE FIX
            Usually:

fsGroup
~~~~

[Source · page 273](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=273)

</details>


## Card 12

**992 · ROOT VS NON-ROOT**

<details>
<summary>Show notes</summary>

~~~~text
Critical concept.

HUGE REALITY
            Many modern images expect:

non-root execution

HUGE RESULT
Root assumptions may fail.
~~~~

[Source · page 273](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=273)

</details>


## Card 13

**993 · ALLOWPRIVILEGEESCALATION**

<details>
<summary>Show notes</summary>

~~~~text
Important.

HUGE PURPOSE
Controls privilege escalation.

PATTERN
            allowPrivilegeEscalation: false

HUGE SECURITY BENEFIT
Hardens containers.
~~~~

[Source · page 273](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=273)

</details>


## Card 14

**994 · SECURE EXAM MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

THINK
            Can app:
read?
write?
execute?
access volume?
~~~~

[Source · page 273](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=273)

</details>


## Card 15

**995 · YAML INDENTATION TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

HUGE REALITY
            SecurityContext indentation errors:

silently break config

HUGE CHECK
            Use:
            kubectl explain pod.spec.containers.securityContext
~~~~

[Source · page 273](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=273)

</details>


## Card 16

**996 · EXEC INTO CONTAINER IS CRITICAL**

<details>
<summary>Show notes</summary>

~~~~text
Elite debugging habit.

HUGE COMMAND
            k exec -it pod -- sh

HUGE BENEFIT
Verify permissions directly.
~~~~

[Source · page 274](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=274)

</details>


## Card 17

**997 · FASTEST SECURITY TROUBLESHOOTING MINDSET**

<details>
<summary>Show notes</summary>

~~~~text
Critical.

THINK
Who is running?
What can they access?
What filesystem is writable?
~~~~

[Source · page 274](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=274)

</details>


## Card 18

**998 · MOST COMMON SECURITYCONTEXT EXAM TRAPS**

<details>
<summary>Show notes</summary>

~~~~text
Very high frequency.

TOP TRAPS
wrong indentation
missing fsGroup
permission denied
wrong UID
~~~~

[Source · page 274](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=274)

</details>


## Card 19

**999 · BIGGEST SECURITYCONTEXT EXAM PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD SecurityContext problems are:

volume permission failures
NOT advanced Linux security.
~~~~

[Source · page 274](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=274)

</details>


## Card 20

**1000 · THE BIGGEST SECURITYCONTEXT SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Most CKAD SecurityContext failures are NOT complex security engineering.
            They are usually:

wrong UID
missing fsGroup
read-only filesystem

permission mismatch
        The strongest candidates ALWAYS verify:

user + filesystem + mounted volume permissions
~~~~

[Source · page 274](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=274)

</details>
