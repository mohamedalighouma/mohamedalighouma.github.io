[← Study index](README.md) · [Exercises](practice.md)

# Shell setup strategy

### Page 1

<details>
<summary>No — for the CKAD exam, you should assume: You cannot rely on Windows sh</summary>

~~~~text
No — for the CKAD exam, you should assume:

You cannot rely on Windows shortcuts, AutoHotkey, external scripts, clipboard managers, macros, or
custom desktop automation.

The exam runs in a controlled browser environment, and external automation can violate exam rules.

What IS safe and normal is using shell aliases/functions inside the Linux terminal provided by the exam
environment.

These are commonly used and expected:

  alias k=kubectl

  export do="--dry-run=client -o yaml"

And optionally:

  alias kgp='kubectl get pods'

  alias kgs='kubectl get svc'

Best safe strategy for CKAD
At the START of the exam:

  alias k=kubectl

  export do="--dry-run=client -o yaml"

Then use:

  k run nginx --image=nginx $do > pod.yaml

This is:

Safe

Fast

Common

Exam-friendly

What you SHOULD practice instead
Build muscle memory for:

  k run
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_ADHD_Friendly_Aliases_Strategy.pdf#page=1)

</details>

### Page 2

<details>
<summary>k create deployment k expose kubectl explain kubectl auth can-i Because</summary>

~~~~text
 k create deployment

 k expose

 kubectl explain

 kubectl auth can-i

Because under stress:

automatic terminal habits
 > remembering syntax

BIG CKAD trick
If you practice these aliases for 1–2 weeks before the exam, they become almost unconscious.

That’s where the real speed comes from.

Not Windows automation.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_ADHD_Friendly_Aliases_Strategy.pdf#page=2)

</details>
