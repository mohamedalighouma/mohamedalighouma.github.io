# CKAD practice exercises

[Study index](README.md) · [Browse 944 source cards](patterns.md)

Use a fresh practice namespace. Run the exercises in order within each section. The solutions below adapt the notes into runnable tasks. Use the original pages to revisit the underlying concepts.

- [Labels and annotations](#labels-and-annotations)
- [Deployments](#deployments)
- [Jobs](#jobs)
- [CronJobs](#cronjobs)
- [Services and ports](#services-and-ports)
- [Configuration](#configuration)
- [Access control](#access-control)
- [Troubleshooting](#troubleshooting)

## Labels and annotations

[Source notes](cards-26.md) · [Labels and selectors](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/)

### Create three nginx Pods named nginx1, nginx2 and nginx3 with the label app=v1

<details>
<summary>Show solution</summary>

```bash
for i in 1 2 3; do
  kubectl run "nginx$i" --image=nginx:alpine --restart=Never --labels=app=v1
done
kubectl get pods -l app=v1 --show-labels
```

All three names should appear. The selector checks the label independently of the Pod names.

</details>

### Move nginx3 to v2 and record the reason as an annotation

<details>
<summary>Show solution</summary>

```bash
kubectl label pod nginx3 app=v2 --overwrite
kubectl annotate pod nginx3 reason=canary
kubectl get pods -l app=v1
kubectl get pod nginx3 -o jsonpath='{.metadata.annotations.reason}{"\n"}'
```

Only nginx1 and nginx2 still match v1. The annotation records context without changing the selector.

</details>

## Deployments

[Source notes](cards-30.md) · [Deployment guide](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

### Create a Deployment named frontend with two replicas, then scale it to four

<details>
<summary>Show solution</summary>

```bash
kubectl create deployment frontend --image=nginx:1.26 --replicas=2
kubectl rollout status deployment/frontend
kubectl scale deployment/frontend --replicas=4
kubectl rollout status deployment/frontend
kubectl get deployment frontend
```

Look for four ready replicas before continuing.

</details>

### Upgrade frontend to nginx:1.27 and roll back to the previous image

<details>
<summary>Show solution</summary>

```bash
kubectl set image deployment/frontend nginx=nginx:1.27
kubectl rollout status deployment/frontend
kubectl rollout history deployment/frontend
kubectl rollout undo deployment/frontend
kubectl rollout status deployment/frontend
kubectl get deploy frontend -o jsonpath='{.spec.template.spec.containers[0].image}{"\n"}'
```

The image should be nginx:1.26. Scaling alone does not create a new Pod template revision.

</details>

## Jobs

[Source notes](cards-43.md) · [Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/)

### Run a one-time BusyBox task named report that prints done

<details>
<summary>Show solution</summary>

```bash
kubectl create job report --image=busybox:1.36 -- echo done
kubectl wait --for=condition=complete job/report --timeout=90s
kubectl logs job/report
```

Check for both a completed Job and the expected output.

</details>

### Generate a Job manifest with three completions and at most two parallel workers

<details>
<summary>Show solution</summary>

```bash
kubectl create job batch --image=busybox:1.36 --dry-run=client -o yaml -- echo ok |
  kubectl patch --local -f - --type=merge \
  -p '{"spec":{"completions":3,"parallelism":2}}' -o yaml > batch.yaml
kubectl apply -f batch.yaml
kubectl wait --for=condition=complete job/batch --timeout=120s
kubectl get job batch
```

Look for 3/3 completions. Parallelism controls how many workers can run concurrently.

</details>

## CronJobs

[Source notes](cards-43.md) · [CronJobs](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/)

### Create a CronJob named pulse that prints the date every five minutes

<details>
<summary>Show solution</summary>

```bash
kubectl create cronjob pulse --image=busybox:1.36 --schedule='*/5 * * * *' -- date
kubectl get cronjob pulse
```

The first field is minutes. Quote the schedule to prevent shell expansion.

</details>

### Test pulse immediately, then pause future scheduled runs

<details>
<summary>Show solution</summary>

```bash
kubectl create job pulse-check --from=cronjob/pulse
kubectl wait --for=condition=complete job/pulse-check --timeout=90s
kubectl logs job/pulse-check
kubectl patch cronjob pulse --type=merge -p '{"spec":{"suspend":true}}'
kubectl get cronjob pulse
```

The manual Job should log the date. Suspending the schedule leaves existing Jobs alone.

</details>

## Services and ports

[Ports map](source-09.md) · [Source notes](cards-47.md)

### Route Service port 8080 to an nginx container listening on 80

<details>
<summary>Show solution</summary>

```bash
kubectl create deployment shop --image=nginx:alpine
kubectl rollout status deploy/shop
kubectl expose deployment shop --port=8080 --target-port=80
kubectl run probe --image=busybox:1.36 --restart=Never --rm -i -- wget -qO- http://shop:8080
```

The client uses 8080. The backend receives traffic on 80. Declaring containerPort alone cannot change what the application listens on.

</details>

### Diagnose an empty backend list for shop and correct a mismatched app label

<details>
<summary>Show solution</summary>

```bash
kubectl describe service shop
kubectl get pods --show-labels
kubectl get endpointslice -l kubernetes.io/service-name=shop -o yaml
# Only if the Pods have app=shop and the Service has the wrong app value
kubectl patch service shop --type=merge -p '{"spec":{"selector":{"app":"shop"}}}'
kubectl get endpointslice -l kubernetes.io/service-name=shop
```

Check every selector key, the namespace and Pod readiness before changing the Service.

</details>

## Configuration

[Source notes](cards-20.md)

### Inject MODE=study into a Deployment from a ConfigMap

<details>
<summary>Show solution</summary>

```bash
kubectl create configmap settings --from-literal=MODE=study
kubectl create deployment config-web --image=nginx:alpine
kubectl set env deploy/config-web --from=configmap/settings
kubectl rollout status deploy/config-web
kubectl exec deploy/config-web -- printenv MODE
```

Expect study. Existing containers keep their original environment after a ConfigMap edit.

</details>

### Change MODE to review and refresh the running Pods

<details>
<summary>Show solution</summary>

```bash
kubectl patch configmap settings --type=merge -p '{"data":{"MODE":"review"}}'
kubectl rollout restart deploy/config-web
kubectl rollout status deploy/config-web
kubectl exec deploy/config-web -- printenv MODE
```

Confirm the replacement Pod prints review.

</details>

## Access control

[RBAC notes](source-16.md) · [Identity and permissions](cards-34.md)

### Grant a ServiceAccount permission to get and list Pods in the current namespace

<details>
<summary>Show solution</summary>

```bash
ns=$(kubectl config view --minify -o jsonpath='{..namespace}')
ns=${ns:-default}
kubectl create serviceaccount reader
kubectl create role read-pods --verb=get,list --resource=pods
kubectl create rolebinding reader-access --role=read-pods --serviceaccount="$ns:reader"
```

The Role defines permissions. The binding assigns them to this namespace’s reader account.

</details>

### Verify that reader can list Pods and cannot delete them

<details>
<summary>Show solution</summary>

```bash
kubectl auth can-i list pods --as="system:serviceaccount:$ns:reader"
kubectl auth can-i delete pods --as="system:serviceaccount:$ns:reader"
```

Expect yes then no in an isolated namespace. Other grants can change the result. The caller needs impersonation permission.

</details>

## Troubleshooting

[Debug flow](source-12.md) · [Common fixes](source-14.md)

### A Pod named worker keeps restarting. Recover logs from the failed container named app

<details>
<summary>Show solution</summary>

```bash
kubectl describe pod worker
kubectl logs worker -c app --previous
kubectl logs worker -c app
```

Compare the previous exit reason with the logs. If it says OOMKilled, inspect memory usage and limits before changing application settings.

</details>

### A Pod named api is Running but never becomes Ready. What should you inspect?

<details>
<summary>Show solution</summary>

```bash
kubectl describe pod api
kubectl get pod api -o yaml
kubectl logs api --all-containers
```

Compare the readiness probe path, scheme and port with the actual listener. Check events for timeouts or failed HTTP responses. A readiness failure alone does not restart a container.

</details>

[Back to the study index](README.md)
