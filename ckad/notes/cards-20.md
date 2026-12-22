[← Study index](README.md) · [All cards](patterns.md)

# Environment variables

- [381 · THE “ENV VARIABLE” PATTERN](#card-1)
- [382 · THE “envFrom” PATTERN](#card-2)
- [383 · THE “CONFIGMAP VOLUME” PATTERN](#card-3)
- [384 · THE “SECRET VOLUME” PATTERN](#card-4)
- [385 · THE “READINESS PROBE” PATTERN](#card-5)
- [386 · THE “LIVENESS PROBE” PATTERN](#card-6)
- [387 · THE “RESOURCE LIMITS” PATTERN](#card-7)
- [388 · THE “SECURITYCONTEXT” PATTERN](#card-8)
- [389 · THE “CAPABILITIES DROP” PATTERN](#card-9)
- [390 · THE “PVC MOUNT” PATTERN](#card-10)
- [391 · THE “INITCONTAINER” PATTERN](#card-11)
- [392 · THE “MULTI-CONTAINER POD” PATTERN](#card-12)
- [393 · THE “NODESELECTOR” PATTERN](#card-13)
- [394 · THE “TOLERATIONS” PATTERN](#card-14)
- [395 · THE “NETWORKPOLICY” PATTERN](#card-15)
- [396 · THE “SERVICE SELECTOR” PATTERN](#card-16)
- [397 · THE “INGRESS RULE” PATTERN](#card-17)
- [398 · THE “HPA” PATTERN](#card-18)
- [399 · THE “ROLE/RBAC” PATTERN](#card-19)
- [400 · THE BIGGEST YAML CKAD SECRET](#card-20)

## Card 1

**381 · THE “ENV VARIABLE” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
env:

- name:
value:

CONFIGMAP VERSION
   env:

- name: DB_HOST
     valueFrom:

          configMapKeyRef:

name: app-config
key: host

SECRET VERSION
   env:

- name: PASSWORD
     valueFrom:

          secretKeyRef:

name: db-secret
key: password

HUGE EXAM TRAPS

wrong key
wrong secret name
typo in env name
~~~~

[Source · page 92](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=92)

</details>


## Card 2

**382 · THE “envFrom” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
envFrom:

- configMapRef:
name: app-config

HUGE DIFFERENCE

env → one variable
envFrom → all variables

HUGE TRAP

Mixing them.
~~~~

[Source · page 92](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=92)

</details>


## Card 3

**383 · THE “CONFIGMAP VOLUME” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
volumes:

- name: config
        configMap:

name: app-config
      volumeMounts:

- name: config
mountPath: /etc/config

HUGE RULE

Names MUST match EXACTLY.
~~~~

[Source · page 93](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=93)

</details>


## Card 4

**384 · THE “SECRET VOLUME” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
volumes:

- name: secret-volume
        secret:

secretName: my-secret

HUGE TRAP

name:
vs:
secretName:
~~~~

[Source · page 93](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=93)

</details>


## Card 5

**385 · THE “READINESS PROBE” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
readinessProbe:

httpGet:
path: /health
port: 8080

HUGE RULE

Readiness controls:

traffic
HUGE TRAPS

wrong path
wrong port
~~~~

[Source · page 93](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=93)

</details>


## Card 6

**386 · THE “LIVENESS PROBE” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
livenessProbe:

httpGet:
path: /healthz
port: 8080

HUGE RULE

Liveness controls:

restart
HUGE TRAP

Probe too aggressive.
~~~~

[Source · page 93](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=93)

</details>


## Card 7

**387 · THE “RESOURCE LIMITS” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
resources:

        requests:

cpu: "100m"
memory: "128Mi"
        limits:

cpu: "500m"
memory: "512Mi"

HUGE LESSON

requests → guaranteed
limits → maximum

HUGE TRAPS

Pending → requests too high
OOMKilled → limits too low
~~~~

[Source · page 94](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=94)

</details>


## Card 8

**388 · THE “SECURITYCONTEXT” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
securityContext:

runAsNonRoot: true
runAsUser: 1000

HUGE RULE

SecurityContext often fixes:

PodSecurity restrictions
~~~~

[Source · page 94](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=94)

</details>


## Card 9

**389 · THE “CAPABILITIES DROP” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
securityContext:

capabilities:
drop:
- ALL

HUGE TRAP

Indentation mistakes.
~~~~

[Source · page 94](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=94)

</details>


## Card 10

**390 · THE “PVC MOUNT” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
volumes:

- name: data
        persistentVolumeClaim:

claimName: my-pvc
   volumeMounts:

- name: data
mountPath: /data

HUGE RULE

PVC name must exist FIRST.
~~~~

[Source · page 94](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=94)

</details>


## Card 11

**391 · THE “INITCONTAINER” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
initContainers:

- name: init
image: busybox

HUGE RULE

InitContainer runs BEFORE app containers.

HUGE SYMPTOM

Init:0/1
~~~~

[Source · page 94](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=94)

</details>


## Card 12

**392 · THE “MULTI-CONTAINER POD” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
containers:

- name: app
- name: sidecar

HUGE TRAP

Wrong container logs.

USE
   k logs pod -c sidecar
~~~~

[Source · page 95](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=95)

</details>


## Card 13

**393 · THE “NODESELECTOR” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
nodeSelector:

disk: ssd

HUGE TRAP

No matching node labels.

RESULT

Pending
~~~~

[Source · page 95](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=95)

</details>


## Card 14

**394 · THE “TOLERATIONS” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
tolerations:

- key: "special"
operator: "Exists"

HUGE RULE

Tolerations allow scheduling onto tainted nodes.
~~~~

[Source · page 95](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=95)

</details>


## Card 15

**395 · THE “NETWORKPOLICY” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
podSelector:

matchLabels:

HUGE RULE

Policies are label-driven.

HUGE TRAP

Selector matches nothing.
~~~~

[Source · page 95](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=95)

</details>


## Card 16

**396 · THE “SERVICE SELECTOR” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
selector:

app: nginx

HUGE RULE

Must EXACTLY match Pod labels.
~~~~

[Source · page 95](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=95)

</details>


## Card 17

**397 · THE “INGRESS RULE” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
rules:

- host: app.example.com

HUGE TRAP

Testing without Host header.

TEST
   curl -H "Host: app.example.com"
~~~~

[Source · page 96](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=96)

</details>


## Card 18

**398 · THE “HPA” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
metrics:

- type: Resource

HUGE RULE

HPA depends on:

CPU requests + metrics-server
~~~~

[Source · page 96](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=96)

</details>


## Card 19

**399 · THE “ROLE/RBAC” PATTERN**

<details>
<summary>Show notes</summary>

~~~~text
subjects:

- kind: ServiceAccount

HUGE TRAP

Wrong namespace in binding.
~~~~

[Source · page 96](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=96)

</details>


## Card 20

**400 · THE BIGGEST YAML CKAD SECRET**

<details>
<summary>Show notes</summary>

~~~~text
Strong candidates stop:

reading YAML line-by-line

Instead they recognize:

visual Kubernetes patterns
That dramatically improves:

speed
focus
accuracy
~~~~

[Source · page 96](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=96)

</details>
