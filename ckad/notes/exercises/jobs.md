[All topics](README.md) · [Card crosswalk](cards.md) · [PDF pages](pages.md)

# Jobs and CronJobs

[Start here · Practice this topic](https://mohamedalighouma.github.io/ckad/cards/#jobs) · [All study paths](../patterns.md)

- [Run a one-time BusyBox Job named report that prints done.](#exercise-1)
- [A Job never completes. Separate retries from a process that never exits.](#exercise-2)
- [Require three successful completions with at most two concurrent workers and a limited retry budget.](#exercise-3)
- [Schedule a date print every five minutes and identify the controller chain.](#exercise-4)
- [Test the pulse template immediately without waiting for its schedule.](#exercise-5)
- [Manual runs work but scheduled Jobs are missing. Find the scheduler constraint.](#exercise-6)
- [Keep two successes and one failure while pausing future runs.](#exercise-7)

## Exercise 1

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#jobs-1)

**Run a one-time BusyBox Job named report that prints done.**

<details>
<summary>Show solution</summary>

A successful finite task exits and reaches Complete. Check the log as well as status.

```bash
kubectl create job report --image=busybox:1.36 -- echo done
kubectl wait --for=condition=complete job/report --timeout=90s
kubectl logs job/report
```

</details>

<details>
<summary>Related notes</summary>

- [C785 · JOB = FINITE TASK](../cards-43.md#card-1)
- [C787 · FAST JOB CREATION](../cards-43.md#card-3)
- [C789 · THE MOST IMPORTANT JOB CHECK](../cards-43.md#card-5)
- [C790 · JOB POD STATUS MATTERS](../cards-43.md#card-6)
- [C791 · JOB LOGS ARE CRITICAL](../cards-43.md#card-7)
- [C799 · JOBS SHOULD EXIT](../cards-43.md#card-15)
- [C804 · THE BIGGEST JOB SECRET](../cards-43.md#card-20)

[PDF 00 · p. 188](../source-00-3.md#page-188) · [PDF 00 · p. 695](../source-00-11.md#page-695) · [PDF 00 · p. 696](../source-00-11.md#page-696) · [PDF 00 · p. 697](../source-00-11.md#page-697)

</details>

[Back to questions](#jobs-and-cronjobs)

## Exercise 2

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#jobs-2)

**A Job never completes. Separate retries from a process that never exits.**

<details>
<summary>Show solution</summary>

Inspect every attempt and the actual command. A server image can run indefinitely. For OnFailure look for container restarts and previous logs.

```bash
kubectl describe job report
kubectl get pods -l job-name=report
kubectl logs -l job-name=report --prefix
```

</details>

<details>
<summary>Related notes</summary>

- [C039 · JOB FAILS](../cards-02.md#card-18)
- [C107 · JOB NEVER COMPLETES](../cards-06.md#card-3)
- [C794 · JOB FAILURE DEBUG FLOW](../cards-43.md#card-10)
- [C800 · IMAGE CHOICE MATTERS](../cards-43.md#card-16)
- [C801 · CRASHLOOPS INSIDE JOBS](../cards-43.md#card-17)
- [C802 · FASTEST JOB TROUBLESHOOTING MINDSET](../cards-43.md#card-18)
- [C803 · MOST COMMON JOB/CRONJOB EXAM TRAPS](../cards-43.md#card-19)

[PDF 00 · p. 188](../source-00-3.md#page-188) · [PDF 00 · p. 243](../source-00-4.md#page-243) · [PDF 00 · p. 699](../source-00-11.md#page-699) · [PDF 00 · p. 702](../source-00-11.md#page-702)

</details>

[Back to questions](#jobs-and-cronjobs)

## Exercise 3

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#jobs-3)

**Require three successful completions with at most two concurrent workers and a limited retry budget.**

<details>
<summary>Show solution</summary>

These Job spec fields control different outcomes. backoffLimit counts failures toward the retry limit. Use a finite command and a suitable restartPolicy.

```yaml
completions: 3
parallelism: 2
backoffLimit: 2
template:
  spec:
    restartPolicy: Never
    containers:
      - name: task
        image: busybox:1.36
        command: ["echo","ok"]
```

</details>

<details>
<summary>Related notes</summary>

- [C795 · BACKOFFLIMIT CONCEPT](../cards-43.md#card-11)
- [C796 · PARALLELISM VS COMPLETIONS](../cards-43.md#card-12)

[PDF 00 · p. 700](../source-00-11.md#page-700)

</details>

[Back to questions](#jobs-and-cronjobs)

## Exercise 4

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#jobs-4)

**Schedule a date print every five minutes and identify the controller chain.**

<details>
<summary>Show solution</summary>

Quote the five-field schedule. The CronJob creates Jobs that manage Pods.

```bash
kubectl create cronjob pulse --image=busybox:1.36 --schedule='*/5 * * * *' -- date
kubectl get cronjob pulse
```

</details>

<details>
<summary>Related notes</summary>

- [C088 · CRONJOB QUESTIONS](../cards-05.md#card-4)
- [C258 · “CREATE CRONJOB”](../cards-14.md#card-14)
- [C786 · CRONJOB = SCHEDULED JOB](../cards-43.md#card-2)
- [C788 · FAST CRONJOB CREATION](../cards-43.md#card-4)
- [C793 · CRON SCHEDULE TRAPS](../cards-43.md#card-9)
- [C797 · CRONJOB CREATES JOBS](../cards-43.md#card-13)

[PDF 00 · p. 228](../source-00-4.md#page-228) · [PDF 00 · p. 360](../source-00-6.md#page-360) · [PDF 00 · p. 695](../source-00-11.md#page-695) · [PDF 00 · p. 696](../source-00-11.md#page-696)

</details>

[Back to questions](#jobs-and-cronjobs)

## Exercise 5

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#jobs-5)

**Test the pulse template immediately without waiting for its schedule.**

<details>
<summary>Show solution</summary>

A successful manual run validates the template independently of scheduler timing.

```bash
kubectl create job pulse-check --from=cronjob/pulse
kubectl wait --for=condition=complete job/pulse-check --timeout=90s
kubectl logs job/pulse-check
```

</details>

<details>
<summary>Related notes</summary>

- [C317 · TEST CRONJOBS IMMEDIATELY](../cards-17.md#card-13)
- [C440 · TEST CRONJOBS FAST](../cards-23.md#card-16)
- [C792 · CRONJOB TESTING SECRET](../cards-43.md#card-8)

[PDF 00 · p. 229](../source-00-4.md#page-229) · [PDF 00 · p. 244](../source-00-4.md#page-244) · [PDF 00 · p. 277](../source-00-5.md#page-277) · [PDF 00 · p. 399](../source-00-7.md#page-399)

</details>

[Back to questions](#jobs-and-cronjobs)

## Exercise 6

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#jobs-6)

**Manual runs work but scheduled Jobs are missing. Find the scheduler constraint.**

<details>
<summary>Show solution</summary>

Check suspend, schedule, time zone, last schedule, deadline, active Jobs and concurrencyPolicy. Forbid can skip overlapping runs.

```bash
kubectl describe cronjob pulse
kubectl get jobs --sort-by=.metadata.creationTimestamp
```

</details>

<details>
<summary>Related notes</summary>

- [C040 · CRONJOB NOT RUNNING](../cards-02.md#card-19)
- [C108 · CRONJOB DOESN’T RUN](../cards-06.md#card-4)
- [C133 · IF CRONJOB DOESN’T RUN](../cards-07.md#card-9)
- [C157 · THE “CRONJOB ISSUE” REFLEX](../cards-08.md#card-13)
- [C173 · “FIX THE CRONJOB”](../cards-09.md#card-9)
- [C219 · IF CRONJOB FAILS](../cards-12.md#card-15)
- [C399 · CRONJOB DEBUG FLOW](../cards-21.md#card-15)

[PDF 00 · p. 189](../source-00-3.md#page-189) · [PDF 00 · p. 244](../source-00-4.md#page-244) · [PDF 00 · p. 260](../source-00-4.md#page-260) · [PDF 00 · p. 277](../source-00-5.md#page-277)

</details>

[Back to questions](#jobs-and-cronjobs)

## Exercise 7

[Practice this card](https://mohamedalighouma.github.io/ckad/cards/#jobs-7)

**Keep two successes and one failure while pausing future runs.**

<details>
<summary>Show solution</summary>

History limits apply separately. Suspension does not stop already running Jobs.

```bash
kubectl patch cronjob pulse --type=merge -p '{"spec":{"successfulJobsHistoryLimit":2,"failedJobsHistoryLimit":1,"suspend":true}}'
```

</details>

<details>
<summary>Related notes</summary>

- [C798 · HISTORY LIMITS](../cards-43.md#card-14)

[PDF 00 · p. 701](../source-00-11.md#page-701) · [PDF 00 · p. 702](../source-00-11.md#page-702)

</details>

[Back to questions](#jobs-and-cronjobs)

[Choose another topic](../patterns.md)
