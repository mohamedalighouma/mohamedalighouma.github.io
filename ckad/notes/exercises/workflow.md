[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Workflow and kubectl

- [Design a five-minute drill that tests recognition instead of recall.](#exercise-1)
- [Two tasks remain. One is blocked and one is familiar. What do you do?](#exercise-2)
- [Turn “create web in dev, two replicas on port 80” into a verification checklist.](#exercise-3)
- [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](#exercise-4)
- [Keep two practice tasks in different namespaces from affecting each other.](#exercise-5)
- [Set up a Bash alias and reusable dry-run flags. Generate a Pod without creating it.](#exercise-6)
- [Enable Bash completion for kubectl and its alias.](#exercise-7)
- [Generate a two-replica Deployment manifest, validate it and apply it.](#exercise-8)
- [Find the exact path and allowed fields for a container readiness probe in a Deployment.](#exercise-9)
- [A YAML file parses but the API rejects a misplaced field. Locate the error.](#exercise-10)
- [Change just the replica count of an existing Deployment interactively.](#exercise-11)
- [Choose between an imperative command and a saved manifest.](#exercise-12)
- [Inventory the current namespace and find objects omitted by get all.](#exercise-13)
- [Print Pod names, IPs and nodes, then extract just one IP for a script.](#exercise-14)
- [List only Pending production Pods, oldest first.](#exercise-15)
- [Copy a configuration file from the app container for inspection.](#exercise-16)
- [Inspect the current directory and user in one container without opening a shell.](#exercise-17)
- [Launch a temporary client to test a cluster-local address.](#exercise-18)
- [Prove a change fixed the requested behavior before moving on.](#exercise-19)
- [A fresh terminal has no aliases and a desktop macro is unavailable. How do you keep working?](#exercise-20)
- [Review a Markdown exercise on Windows and check how an indented manifest renders.](#exercise-21)
- [Follow the last 30 log lines from one container while reproducing a failed HTTP request.](#exercise-22)

## Exercise 1

**Design a five-minute drill that tests recognition instead of recall.**

<details>
<summary>Show solution</summary>

Ask a partner to change one label in a test workload. Predict the symptom, check the selected backends, correct the mismatch, and repeat the original request. Record time to diagnosis separately from repair time.

```bash
kubectl get pods --show-labels
kubectl get svc,endpointslices
```

</details>

<details>
<summary>Related notes</summary>

[C001](../cards-01.md#card-1) · [C002](../cards-01.md#card-2) · [C020](../cards-01.md#card-20) · [C021](../cards-01.md#card-21) · [C025](../cards-02.md#card-4) · [C044](../cards-02.md#card-23) · [C065](../cards-04.md#card-1) · [C066](../cards-04.md#card-2) · [C091](../cards-05.md#card-7) · [C115](../cards-06.md#card-11) · [C135](../cards-07.md#card-11) · [C138](../cards-07.md#card-14) · [C160](../cards-08.md#card-16) · [C178](../cards-09.md#card-14) · [C179](../cards-09.md#card-15) · [C203](../cards-10.md#card-19) · [C204](../cards-10.md#card-20) · [C224](../cards-12.md#card-20) · [C244](../cards-13.md#card-20) · [C264](../cards-14.md#card-20) · [C284](../cards-15.md#card-20) · [C304](../cards-16.md#card-20) · [C321](../cards-17.md#card-17) · [C324](../cards-17.md#card-20) · [C344](../cards-18.md#card-20) · [C364](../cards-19.md#card-20) · [C423](../cards-22.md#card-19) · [C424](../cards-22.md#card-20) · [C444](../cards-23.md#card-20) · [C484](../cards-25.md#card-20) · [C504](../cards-26.md#card-20) · [C520](../cards-27.md#card-16) · [C523](../cards-27.md#card-19) · [C524](../cards-27.md#card-20) · [C544](../cards-28.md#card-20) · [C564](../cards-29.md#card-20) · [C683](../cards-37.md#card-19) · [C684](../cards-37.md#card-20) · [PDF 00 · p. 322](../source-00-5.md#page-322) · [PDF 00 · p. 111](../source-00-2.md#page-111) · [PDF 00 · p. 134](../source-00-3.md#page-134) · [PDF 00 · p. 152](../source-00-3.md#page-152)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 2

**Two tasks remain. One is blocked and one is familiar. What do you do?**

<details>
<summary>Show solution</summary>

Save the working manifest and the exact failing check. Complete and verify the familiar task. Return with a time limit and a new hypothesis. Treat time limits as practice tools, not scoring rules.

</details>

<details>
<summary>Related notes</summary>

[C022](../cards-02.md#card-1) · [C023](../cards-02.md#card-2) · [C045](../cards-03.md#card-1) · [C236](../cards-13.md#card-12) · [C237](../cards-13.md#card-13) · [C303](../cards-16.md#card-19) · [C319](../cards-17.md#card-15) · [C320](../cards-17.md#card-16) · [C323](../cards-17.md#card-19) · [C360](../cards-19.md#card-16) · [C412](../cards-22.md#card-8) · [C413](../cards-22.md#card-9) · [C513](../cards-27.md#card-9) · [C516](../cards-27.md#card-12) · [C517](../cards-27.md#card-13) · [C674](../cards-37.md#card-10) · [PDF 00 · p. 322](../source-00-5.md#page-322) · [PDF 00 · p. 153](../source-00-3.md#page-153) · [PDF 00 · p. 154](../source-00-3.md#page-154) · [PDF 00 · p. 155](../source-00-3.md#page-155)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 3

**Turn “create web in dev, two replicas on port 80” into a verification checklist.**

<details>
<summary>Show solution</summary>

Check the spelling, namespace, ready replica count, selector and actual HTTP response. Keep these requirements visible while you work.

```bash
kubectl -n dev get deploy web
kubectl -n dev get svc web -o wide
```

</details>

<details>
<summary>Related notes</summary>

[C225](../cards-13.md#card-1) · [C307](../cards-17.md#card-3) · [C445](../cards-24.md#card-1) · [C446](../cards-24.md#card-2) · [C447](../cards-24.md#card-3) · [C449](../cards-24.md#card-5) · [C462](../cards-24.md#card-18) · [C464](../cards-24.md#card-20) · [C505](../cards-27.md#card-1) · [C506](../cards-27.md#card-2) · [C511](../cards-27.md#card-7) · [C521](../cards-27.md#card-17) · [PDF 00 · p. 310](../source-00-5.md#page-310) · [PDF 00 · p. 338](../source-00-6.md#page-338) · [PDF 00 · p. 393](../source-00-7.md#page-393) · [PDF 00 · p. 479](../source-00-8.md#page-479)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 4

**A resource seems to be missing. Confirm the cluster and namespace before recreating it.**

<details>
<summary>Show solution</summary>

Compare the active context with the task. Search across namespaces if authorized, then use an explicit namespace.

```bash
kubectl config current-context
kubectl config get-contexts
kubectl get deploy -A
kubectl -n dev get deploy web
```

</details>

<details>
<summary>Related notes</summary>

[C489](../cards-26.md#card-5) · [C003](../cards-01.md#card-3) · [C067](../cards-04.md#card-3) · [C071](../cards-04.md#card-7) · [C151](../cards-08.md#card-7) · [C185](../cards-10.md#card-1) · [C285](../cards-16.md#card-1) · [C359](../cards-19.md#card-15) · [C418](../cards-22.md#card-14) · [C442](../cards-23.md#card-18) · [C448](../cards-24.md#card-4) · [PDF 00 · p. 317](../source-00-5.md#page-317) · [PDF 00 · p. 46](../source-00-1.md#page-46) · [PDF 00 · p. 51](../source-00-1.md#page-51) · [PDF 00 · p. 52](../source-00-1.md#page-52)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 5

**Keep two practice tasks in different namespaces from affecting each other.**

<details>
<summary>Show solution</summary>

Use an explicit context and namespace on each command. Confirm both flags again when resuming a task.

```bash
kubectl --context=lab -n dev get pods
kubectl --context=lab -n test get pods
```

</details>

<details>
<summary>Related notes</summary>

[C322](../cards-17.md#card-18) · [C509](../cards-27.md#card-5) · [C515](../cards-27.md#card-11) · [PDF 00 · p. 401](../source-00-7.md#page-401) · [PDF 00 · p. 520](../source-00-8.md#page-520) · [PDF 00 · p. 523](../source-00-9.md#page-523)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 6

**Set up a Bash alias and reusable dry-run flags. Generate a Pod without creating it.**

<details>
<summary>Show solution</summary>

Run each line in an interactive Bash session. Optional aliases include `alias kgp="kubectl get pods"` and `alias kgs="kubectl get svc"`. Check the resulting file before applying it.

```bash
alias k=kubectl
export do="--dry-run=client -o yaml"
k run web --image=nginx:alpine $do > pod.yaml
```

</details>

<details>
<summary>Related notes</summary>

[C415](../cards-22.md#card-11) · [C305](../cards-17.md#card-1) · [C508](../cards-27.md#card-4) · [C519](../cards-27.md#card-15) · [C666](../cards-37.md#card-2) · [C667](../cards-37.md#card-3) · [PDF 00 · p. 46](../source-00-1.md#page-46) · [PDF 00 · p. 86](../source-00-2.md#page-86) · [PDF 00 · p. 112](../source-00-2.md#page-112) · [PDF 00 · p. 113](../source-00-2.md#page-113)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 7

**Enable Bash completion for kubectl and its alias.**

<details>
<summary>Show solution</summary>

With bash-completion installed, source the completion script and register the alias. Try completing a Pod name with Tab.

```bash
source <(kubectl completion bash)
alias k=kubectl
complete -o default -F __start_kubectl k
```

</details>

<details>
<summary>Related notes</summary>

[C306](../cards-17.md#card-2) · [C671](../cards-37.md#card-7) · [C672](../cards-37.md#card-8) · [PDF 00 · p. 132](../source-00-3.md#page-132) · [PDF 00 · p. 392](../source-00-7.md#page-392) · [PDF 00 · p. 461](../source-00-8.md#page-461) · [PDF 00 · p. 518](../source-00-8.md#page-518)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 8

**Generate a two-replica Deployment manifest, validate it and apply it.**

<details>
<summary>Show solution</summary>

A server dry run checks admission without persisting the object. Review the diff before applying.

```bash
kubectl create deployment web --image=nginx:alpine --replicas=2 --dry-run=client -o yaml > web.yaml
kubectl apply --dry-run=server -f web.yaml
kubectl diff -f web.yaml
kubectl apply -f web.yaml
```

</details>

<details>
<summary>Related notes</summary>

[C483](../cards-25.md#card-19) · [C042](../cards-02.md#card-21) · [C159](../cards-08.md#card-15) · [C201](../cards-10.md#card-17) · [C233](../cards-13.md#card-9) · [C263](../cards-14.md#card-19) · [C309](../cards-17.md#card-5) · [C406](../cards-22.md#card-2) · [C435](../cards-23.md#card-11) · [C533](../cards-28.md#card-9) · [C668](../cards-37.md#card-4) · [PDF 00 · p. 311](../source-00-5.md#page-311) · [PDF 00 · p. 29](../source-00-1.md#page-29) · [PDF 00 · p. 64](../source-00-1.md#page-64) · [PDF 00 · p. 86](../source-00-2.md#page-86)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 9

**Find the exact path and allowed fields for a container readiness probe in a Deployment.**

<details>
<summary>Show solution</summary>

Inspect the nested schema and then read the specific field description.

```bash
kubectl explain deployment.spec.template.spec.containers.readinessProbe --recursive
kubectl explain pod.spec.containers.readinessProbe.httpGet
```

</details>

<details>
<summary>Related notes</summary>

[C043](../cards-02.md#card-22) · [C089](../cards-05.md#card-5) · [C234](../cards-13.md#card-10) · [C269](../cards-15.md#card-5) · [C311](../cards-17.md#card-7) · [C362](../cards-19.md#card-18) · [C417](../cards-22.md#card-13) · [C436](../cards-23.md#card-12) · [C525](../cards-28.md#card-1) · [C526](../cards-28.md#card-2) · [C669](../cards-37.md#card-5) · [C670](../cards-37.md#card-6) · [PDF 00 · p. 114](../source-00-2.md#page-114) · [PDF 00 · p. 129](../source-00-2.md#page-129) · [PDF 00 · p. 190](../source-00-3.md#page-190) · [PDF 00 · p. 229](../source-00-4.md#page-229)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 10

**A YAML file parses but the API rejects a misplaced field. Locate the error.**

<details>
<summary>Show solution</summary>

Check tabs, list indentation and field scope. A Deployment’s container list belongs below spec.template.spec. Compare against the API schema and validate again.

```bash
kubectl explain deploy.spec.template.spec.containers
kubectl apply --dry-run=server --validate=strict -f web.yaml
```

</details>

<details>
<summary>Related notes</summary>

[C074](../cards-04.md#card-10) · [C134](../cards-07.md#card-10) · [C144](../cards-07.md#card-20) · [C176](../cards-09.md#card-12) · [C199](../cards-10.md#card-15) · [C223](../cards-12.md#card-19) · [C348](../cards-19.md#card-4) · [C384](../cards-20.md#card-20) · [C496](../cards-26.md#card-12) · [C939](../cards-50.md#card-15) · [PDF 00 · p. 114](../source-00-2.md#page-114) · [PDF 00 · p. 122](../source-00-2.md#page-122) · [PDF 00 · p. 218](../source-00-4.md#page-218) · [PDF 00 · p. 261](../source-00-5.md#page-261)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 11

**Change just the replica count of an existing Deployment interactively.**

<details>
<summary>Show solution</summary>

Edit spec.replicas, save and inspect the resulting object. Leave unrelated fields unchanged.

```bash
kubectl edit deploy web
kubectl get deploy web
```

</details>

<details>
<summary>Related notes</summary>

[C310](../cards-17.md#card-6) · [C361](../cards-19.md#card-17) · [C405](../cards-22.md#card-1) · [C420](../cards-22.md#card-16) · [C503](../cards-26.md#card-19) · [C534](../cards-28.md#card-10) · [PDF 00 · p. 321](../source-00-5.md#page-321) · [PDF 00 · p. 394](../source-00-7.md#page-394) · [PDF 00 · p. 426](../source-00-7.md#page-426) · [PDF 00 · p. 455](../source-00-7.md#page-455)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 12

**Choose between an imperative command and a saved manifest.**

<details>
<summary>Show solution</summary>

For a simple one-off Pod use run. For repeatable changes generate YAML, edit the file and apply it. Compare the resulting specs.

```bash
kubectl run once --image=nginx:alpine --restart=Never
kubectl run repeat --image=nginx:alpine --dry-run=client -o yaml > repeat.yaml
```

</details>

<details>
<summary>Related notes</summary>

[C308](../cards-17.md#card-4) · [C416](../cards-22.md#card-12) · [C514](../cards-27.md#card-10) · [C665](../cards-37.md#card-1) · [PDF 00 · p. 48](../source-00-1.md#page-48) · [PDF 00 · p. 112](../source-00-2.md#page-112) · [PDF 00 · p. 113](../source-00-2.md#page-113) · [PDF 00 · p. 115](../source-00-2.md#page-115)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 13

**Inventory the current namespace and find objects omitted by get all.**

<details>
<summary>Show solution</summary>

Compare the common workload list with configuration, storage and policies. Use wide output to locate Pod IPs and nodes.

```bash
kubectl get all
kubectl get cm,pvc,networkpolicy,ingress
kubectl get pods -o wide
```

</details>

<details>
<summary>Related notes</summary>

[C024](../cards-02.md#card-3) · [C046](../cards-03.md#card-2) · [C137](../cards-07.md#card-13) · [C283](../cards-15.md#card-19) · [C425](../cards-23.md#card-1) · [C426](../cards-23.md#card-2) · [C518](../cards-27.md#card-14) · [C541](../cards-28.md#card-17) · [PDF 00 · p. 68](../source-00-2.md#page-68) · [PDF 00 · p. 120](../source-00-2.md#page-120) · [PDF 00 · p. 154](../source-00-3.md#page-154) · [PDF 00 · p. 192](../source-00-3.md#page-192)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 14

**Print Pod names, IPs and nodes, then extract just one IP for a script.**

<details>
<summary>Show solution</summary>

Custom columns produce a readable table. JSONPath returns the selected field.

```bash
kubectl get pods -o custom-columns=NAME:.metadata.name,IP:.status.podIP,NODE:.spec.nodeName
kubectl get pod web -o jsonpath='{.status.podIP}'
```

</details>

<details>
<summary>Related notes</summary>

[C527](../cards-28.md#card-3) · [C529](../cards-28.md#card-5) · [PDF 00 · p. 530](../source-00-9.md#page-530) · [PDF 00 · p. 531](../source-00-9.md#page-531) · [PDF 00 · p. 532](../source-00-9.md#page-532) · [PDF 06 · p. 5](../source-06.md#page-5)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 15

**List only Pending production Pods, oldest first.**

<details>
<summary>Show solution</summary>

Combine a label selector with a supported field selector and sort by creation time.

```bash
kubectl get pods -l env=prod --field-selector=status.phase=Pending --sort-by=.metadata.creationTimestamp
```

</details>

<details>
<summary>Related notes</summary>

[C530](../cards-28.md#card-6) · [C531](../cards-28.md#card-7) · [C532](../cards-28.md#card-8) · [PDF 00 · p. 48](../source-00-1.md#page-48) · [PDF 00 · p. 53](../source-00-1.md#page-53) · [PDF 00 · p. 532](../source-00-9.md#page-532) · [PDF 00 · p. 533](../source-00-9.md#page-533)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 16

**Copy a configuration file from the app container for inspection.**

<details>
<summary>Show solution</summary>

The container needs tar for kubectl cp. If unavailable, read a known text file with cat.

```bash
kubectl cp web:/etc/app/config.yaml ./config.yaml -c app
```

</details>

<details>
<summary>Related notes</summary>

[C539](../cards-28.md#card-15) · [PDF 00 · p. 54](../source-00-1.md#page-54) · [PDF 00 · p. 80](../source-00-2.md#page-80) · [PDF 00 · p. 87](../source-00-2.md#page-87) · [PDF 00 · p. 537](../source-00-9.md#page-537)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 17

**Inspect the current directory and user in one container without opening a shell.**

<details>
<summary>Show solution</summary>

Pass the executable after the separator. Minimal images may lack these utilities.

```bash
kubectl exec web -c app -- pwd
kubectl exec web -c app -- id
```

</details>

<details>
<summary>Related notes</summary>

[C273](../cards-15.md#card-9) · [C315](../cards-17.md#card-11) · [C421](../cards-22.md#card-17) · [C431](../cards-23.md#card-7) · [C540](../cards-28.md#card-16) · [C940](../cards-50.md#card-16) · [PDF 00 · p. 53](../source-00-1.md#page-53) · [PDF 00 · p. 370](../source-00-6.md#page-370) · [PDF 00 · p. 397](../source-00-7.md#page-397) · [PDF 00 · p. 464](../source-00-8.md#page-464)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 18

**Launch a temporary client to test a cluster-local address.**

<details>
<summary>Show solution</summary>

Use the same namespace as the failing client. Policy tests also require matching labels and identity.

```bash
kubectl run check --rm -it --restart=Never --image=busybox:1.36 -- sh
```

</details>

<details>
<summary>Related notes</summary>

[C316](../cards-17.md#card-12) · [C422](../cards-22.md#card-18) · [C441](../cards-23.md#card-17) · [C538](../cards-28.md#card-14) · [C678](../cards-37.md#card-14) · [PDF 00 · p. 21](../source-00-1.md#page-21) · [PDF 00 · p. 124](../source-00-2.md#page-124) · [PDF 00 · p. 398](../source-00-7.md#page-398) · [PDF 00 · p. 465](../source-00-8.md#page-465)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 19

**Prove a change fixed the requested behavior before moving on.**

<details>
<summary>Show solution</summary>

Repeat the original failing operation. Check rollout completion and actual traffic separately.

```bash
kubectl rollout status deploy/web --timeout=90s
kubectl run test-web --rm -i --restart=Never --image=busybox:1.36 -- wget -qO- http://web
```

</details>

<details>
<summary>Related notes</summary>

[C064](../cards-03.md#card-20) · [C235](../cards-13.md#card-11) · [C318](../cards-17.md#card-14) · [C403](../cards-21.md#card-19) · [C414](../cards-22.md#card-10) · [C443](../cards-23.md#card-19) · [C463](../cards-24.md#card-19) · [C490](../cards-26.md#card-6) · [C512](../cards-27.md#card-8) · [C673](../cards-37.md#card-9) · [PDF 00 · p. 323](../source-00-5.md#page-323) · [PDF 00 · p. 21](../source-00-1.md#page-21) · [PDF 00 · p. 118](../source-00-2.md#page-118) · [PDF 00 · p. 210](../source-00-4.md#page-210)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 20

**A fresh terminal has no aliases and a desktop macro is unavailable. How do you keep working?**

<details>
<summary>Show solution</summary>

Check which commands exist. Use the full executable and flags in a clean shell. Practice without relying on external shortcuts.

```bash
type kubectl
 kubectl run web --image=nginx:alpine --dry-run=client -o yaml
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 90](../source-00-2.md#page-90) · [PDF 00 · p. 128](../source-00-2.md#page-128) · [PDF 00 · p. 129](../source-00-2.md#page-129) · [PDF 00 · p. 130](../source-00-2.md#page-130)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 21

**Review a Markdown exercise on Windows and check how an indented manifest renders.**

<details>
<summary>Show solution</summary>

In VS Code open the file and press Ctrl+Shift+V to preview. Compare the YAML block with the raw text and check it separately with a server dry run. GitHub Preview also renders expandable answers.

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 78](../source-00-2.md#page-78) · [PDF 00 · p. 92](../source-00-2.md#page-92) · [PDF 00 · p. 93](../source-00-2.md#page-93) · [PDF 00 · p. 94](../source-00-2.md#page-94)

</details>

[Back to questions](#workflow-and-kubectl)

## Exercise 22

**Follow the last 30 log lines from one container while reproducing a failed HTTP request.**

<details>
<summary>Show solution</summary>

Use two terminals. Follow the correct container and reproduce one request from the client. Correlate timestamps before stopping the stream with Ctrl+C.

```bash
kubectl logs web -c app --tail=30 --timestamps -f
# In a second terminal
kubectl exec client -- wget -S -O- http://web
```

</details>

<details>
<summary>Related notes</summary>

[PDF 00 · p. 52](../source-00-1.md#page-52)

</details>

[Back to questions](#workflow-and-kubectl)

[Next topic →](diagnosis.md)
