[← Study index](README.md) · [All cards](patterns.md)

# Container templates

- [561 · BASIC CONTAINER PATTERN](#card-1)
- [562 · PORT EXPOSURE PATTERN](#card-2)
- [563 · ENV VARIABLE PATTERN](#card-3)
- [564 · CONFIGMAP ENV PATTERN](#card-4)
- [565 · SECRET ENV PATTERN](#card-5)
- [566 · `envFrom` PATTERN](#card-6)
- [567 · CONFIGMAP VOLUME PATTERN](#card-7)
- [568 · SECRET VOLUME PATTERN](#card-8)
- [569 · EMPTYDIR PATTERN](#card-9)
- [570 · PVC MOUNT PATTERN](#card-10)
- [571 · READINESS PROBE PATTERN](#card-11)
- [572 · LIVENESS PROBE PATTERN](#card-12)
- [573 · RESOURCE REQUESTS/LIMITS PATTERN](#card-13)
- [574 · SECURITYCONTEXT PATTERN](#card-14)
- [575 · CAPABILITIES DROP PATTERN](#card-15)
- [576 · INITCONTAINER PATTERN](#card-16)
- [577 · SIDECAR PATTERN](#card-17)
- [578 · NODESELECTOR PATTERN](#card-18)
- [579 · TOLERATION PATTERN](#card-19)
- [580 · THE BIGGEST YAML RECOGNITION SECRET](#card-20)

## Card 1

**561 · BASIC CONTAINER PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
The foundation of almost everything.

PATTERN
         containers:
         - name: nginx

image: nginx

HUGE RULE
Almost every Pod question starts here.
~~~~

[Source · page 162](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=162)

</details>


## Card 2

**562 · PORT EXPOSURE PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
         ports:
         - containerPort: 8080

HUGE TRAP
This does NOT expose a Service.

It only documents/open ports in container spec.
~~~~

[Source · page 162](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=162)

</details>


## Card 3

**563 · ENV VARIABLE PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Extremely common.

PATTERN
         env:
         - name: APP_MODE

value: production

HUGE TRAP
Indentation mistakes.
~~~~

[Source · page 162](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=162)

</details>


## Card 4

**564 · CONFIGMAP ENV PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
        env:
        - name: DB_HOST

valueFrom:
configMapKeyRef:
name: db-config
key: host

HUGE TRAP
Wrong key.
~~~~

[Source · page 163](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=163)

</details>


## Card 5

**565 · SECRET ENV PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
        env:
        - name: PASSWORD

valueFrom:
secretKeyRef:
name: db-secret
key: password

HUGE TRAP
Wrong secretName.
~~~~

[Source · page 163](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=163)

</details>


## Card 6

**566 · `envFrom` PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
        envFrom:
        - configMapRef:

name: app-config

HUGE DIFFERENCE
env = one variable
envFrom = all variables
~~~~

[Source · page 163](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=163)

</details>


## Card 7

**567 · CONFIGMAP VOLUME PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
           volumes:
           - name: config

configMap:
name: app-config

and:

volumeMounts:
           - name: config

mountPath: /etc/config

HUGE RULE
Volume names must match EXACTLY.
~~~~

[Source · page 163](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=163)

</details>


## Card 8

**568 · SECRET VOLUME PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
           volumes:
           - name: secret-volume

secret:
secretName: app-secret

HUGE TRAP
name:

vs:

secretName:
~~~~

[Source · page 164](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=164)

</details>


## Card 9

**569 · EMPTYDIR PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common in multi-container questions.

PATTERN
           volumes:
           - name: shared

emptyDir: {}

HUGE USE CASES
sidecars
shared files
cache
~~~~

[Source · page 164](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=164)

</details>


## Card 10

**570 · PVC MOUNT PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
           volumes:
           - name: data

persistentVolumeClaim:
claimName: my-pvc

HUGE RULE
PVC must already exist.
~~~~

[Source · page 165](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=165)

</details>


## Card 11

**571 · READINESS PROBE PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Extremely common.

PATTERN
           readinessProbe:

httpGet:
path: /health
port: 8080

HUGE RULE
Controls:

traffic
~~~~

[Source · page 165](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=165)

</details>


## Card 12

**572 · LIVENESS PROBE PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
           livenessProbe:

httpGet:
path: /healthz
port: 8080

HUGE RULE
Controls:

restart
~~~~

[Source · page 165](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=165)

</details>


## Card 13

**573 · RESOURCE REQUESTS/LIMITS PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Extremely common.

PATTERN
          resources:

requests:
cpu: "100m"
memory: "128Mi"
limits:
cpu: "500m"
memory: "512Mi"

HUGE LESSON
requests = guaranteed
limits = maximum
~~~~

[Source · page 165](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=165)

</details>


## Card 14

**574 · SECURITYCONTEXT PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
          securityContext:

runAsNonRoot: true
runAsUser: 1000

HUGE USE CASE
PodSecurity restrictions.
~~~~

[Source · page 166](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=166)

</details>


## Card 15

**575 · CAPABILITIES DROP PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
          securityContext:

capabilities:
drop:
- ALL

HUGE TRAP
Indentation.
~~~~

[Source · page 166](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=166)

</details>


## Card 16

**576 · INITCONTAINER PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN

initContainers:
          - name: init

image: busybox

HUGE RULE
Runs BEFORE app containers.
~~~~

[Source · page 166](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=166)

</details>


## Card 17

**577 · SIDECAR PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Very common.

PATTERN
          containers:
          - name: app
          - name: sidecar

HUGE USE CASES
logging
proxies
shared files
~~~~

[Source · page 167](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=167)

</details>


## Card 18

**578 · NODESELECTOR PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Common.

PATTERN
          nodeSelector:

disk: ssd

HUGE TRAP
No matching node labels.
~~~~

[Source · page 167](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=167)

</details>


## Card 19

**579 · TOLERATION PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
Common.

PATTERN
          tolerations:
          - key: "special"

operator: "Exists"

HUGE RULE
Allows scheduling onto tainted nodes.
~~~~

[Source · page 167](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=167)

</details>


## Card 20

**580 · THE BIGGEST YAML RECOGNITION SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Strong CKAD candidates stop thinking:

“How do I write this YAML?”

Instead they recognize:

repeatable Kubernetes visual patterns

almost instantly.
~~~~

[Source · page 168](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=168)

</details>
