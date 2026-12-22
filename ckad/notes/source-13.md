[← Study index](README.md) · [Exercises](practice.md)

# Ultimate revision guide

### Page 1

<details>
<summary>CKAD Ultimate ADHD-Friendly Revision Guide The BIGGEST CKAD Secret: The</summary>

~~~~text
     CKAD Ultimate ADHD-Friendly Revision
                    Guide
The BIGGEST CKAD Secret:

The exam is mostly repeated troubleshooting patterns and YAML speed.

The strongest candidates do NOT overthink.

They instantly map:

SYMPTOM → ROOT CAUSE → COMMAND → FIX

1. CrashLoopBackOff
          Symptom               CrashLoopBackOff

          Usually Means         Application crashes after starting

          First Command         k logs pod --previous

          Typical Fix           Fix command, env vars, configs, ports

2. ImagePullBackOff
          Symptom               ImagePullBackOff

          Usually Means         Wrong image/tag/private registry

          First Command         k describe po

          Typical Fix           Correct image or registry credentials

3. Running but 0/1 Ready
          Symptom               Running but 0/1 Ready

          Usually Means         Readiness probe failing

          First Command         k describe po

          Typical Fix           Fix readiness path/port

4. Restarts increasing
          Symptom               Restarts increasing
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_ADHD_Revision_Guide.pdf#page=1)

</details>

### Page 2

<details>
<summary>Usually Means Liveness probe or app crash First Command k logs pod --pre</summary>

~~~~text
      Usually Means   Liveness probe or app crash

      First Command   k logs pod --previous

      Typical Fix     Fix probe or app

5. Pending
      Symptom         Pending

      Usually Means   Scheduler issue/resources/PVC

      First Command   k describe po

      Typical Fix     Check events and scheduling

6. No endpoints
      Symptom         No endpoints

      Usually Means   Service selector mismatch

      First Command   k describe svc

      Typical Fix     Fix labels/selectors

7. Service unreachable
      Symptom         Service unreachable

      Usually Means   Wrong targetPort

      First Command   k describe svc

      Typical Fix     Fix targetPort

8. Forbidden
      Symptom         Forbidden

      Usually Means   RBAC problem

      First Command   k auth can-i

      Typical Fix     Fix Role/RoleBinding

9. PVC Pending
      Symptom         PVC Pending
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_ADHD_Revision_Guide.pdf#page=2)

</details>

### Page 3

<details>
<summary>Usually Means No PV/StorageClass First Command k describe pvc Typical Fi</summary>

~~~~text
       Usually Means   No PV/StorageClass

       First Command   k describe pvc

       Typical Fix     Fix storage

10. Init:0/1
       Symptom         Init:0/1

       Usually Means   Init container failed

       First Command   k logs pod -c init-name

       Typical Fix     Fix init logic

11. OOMKilled
       Symptom         OOMKilled

       Usually Means   Memory limit exceeded

       First Command   k describe po

       Typical Fix     Increase memory

12. Ingress not routing
       Symptom         Ingress not routing

       Usually Means   Wrong backend service/port

       First Command   k describe ingress

       Typical Fix     Fix ingress backend

13. ContainerCreating
       Symptom         ContainerCreating

       Usually Means   Volume/network/image issue

       First Command   k describe po

       Typical Fix     Check events

14. DNS failing
       Symptom         DNS failing
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_ADHD_Revision_Guide.pdf#page=3)

</details>

### Page 4

<details>
<summary>Usually Means CoreDNS/network issue First Command nslookup kubernetes.de</summary>

~~~~text
     Usually Means   CoreDNS/network issue

     First Command   nslookup kubernetes.default

     Typical Fix     Check DNS/netpol

15. Connection refused
     Symptom         Connection refused

     Usually Means   App not listening

     First Command   k exec -it pod -- sh

     Typical Fix     Fix app port
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_ADHD_Revision_Guide.pdf#page=4)

</details>

### Page 5

<details>
<summary>The 15 Commands That Solve MOST CKAD Problems k get po k describe po k l</summary>

~~~~text
 The 15 Commands That Solve MOST CKAD
              Problems
k get po

k describe po

k logs pod

k logs pod --previous

k exec -it pod -- sh

k get events --sort-by=.metadata.creationTimestamp

k get svc

k describe svc

k get ingress

k describe ingress

k get pvc

k describe pvc

k rollout status deploy/app

k auth can-i

k get po --show-labels

           YAML Patterns You MUST Memorize
Pod Skeleton
apiVersion: v1
kind: Pod
metadata:
name: nginx
spec:
containers:
- name: nginx
image: nginx

Deployment Skeleton
apiVersion: apps/v1
kind: Deployment
metadata:
name: web
spec:
replicas: 3
selector:
matchLabels:
app: web
template:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_ADHD_Revision_Guide.pdf#page=5)

</details>

### Page 6

<details>
<summary>metadata: labels: app: web spec: containers: - name: nginx image: nginx</summary>

~~~~text
metadata:
labels:
app: web
spec:
containers:
- name: nginx
image: nginx

Service Skeleton
apiVersion: v1
kind: Service
metadata:
name: web
spec:
selector:
app: web
ports:
- port: 80
targetPort: 8080

ConfigMap Environment Variable
env:
- name: DB_HOST
valueFrom:
configMapKeyRef:
name: app-config
key: db_host

Secret Environment Variable
env:
- name: PASSWORD
valueFrom:
secretKeyRef:
name: db-secret
key: password

Volume Mount
volumes:
- name: shared
emptyDir: {}

containers:
- volumeMounts:
- name: shared
mountPath: /data
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_ADHD_Revision_Guide.pdf#page=6)

</details>

### Page 7

<details>
<summary>Imperative Commands = SPEED Create Pod k run nginx --image=nginx Create</summary>

~~~~text
            Imperative Commands = SPEED
Create Pod
k run nginx --image=nginx

Create Deployment
k create deploy web --image=nginx

Expose Deployment
k expose deploy web --port=80 --target-port=8080

Generate YAML
k create deploy web --image=nginx --dry-run=client -o yaml

Scale Deployment
k scale deploy web --replicas=5

Update Image
k set image deploy/web nginx=nginx:1.27

Restart Deployment
k rollout restart deploy/web

Rollback Deployment
k rollout undo deploy/web

Create ConfigMap
k create cm app --from-literal=env=prod

Create Secret
k create secret generic db --from-literal=password=admin
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_ADHD_Revision_Guide.pdf#page=7)

</details>

### Page 8

<details>
<summary>CKAD Time Management Strategy FIRST PASS (easy points) • Imperative comm</summary>

~~~~text
               CKAD Time Management Strategy
FIRST PASS (easy points)
• Imperative commands
• Simple YAML fixes
• Deployments/services
• ConfigMaps/secrets

SECOND PASS
• NetworkPolicy
• Multi-container pods
• Probes
• Volumes

LAST 10 MINUTES
Run verification commands:
k get all -A

k get ingress

k get netpol

k get pvc

k get po -A

                     Most Common CKAD Traps
• Wrong namespace

• Service selector mismatch

• Wrong targetPort

• Image typo

• Wrong container name

• Probe checking wrong port

• Forgetting to apply YAML

• Wrong indentation in YAML

• Missing labels

• RBAC forbidden errors

THE MASTER CKAD MENTAL MODEL

STATUS
↓
EVENTS
↓
LOGS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_ADHD_Revision_Guide.pdf#page=8)

</details>

### Page 9

<details>
<summary>↓ LABELS / SELECTORS ↓ PORTS ↓ PROBES ↓ RBAC ↓ NETWORKPOLICY</summary>

~~~~text
↓
LABELS / SELECTORS
↓
PORTS
↓
PROBES
↓
RBAC
↓
NETWORKPOLICY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_ADHD_Revision_Guide.pdf#page=9)

</details>
