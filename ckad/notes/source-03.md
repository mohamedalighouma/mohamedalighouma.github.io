[← Study index](README.md) · [Exercises](practice.md)

# Printable alias sheet

### Page 1

<details>
<summary>These are commonly used and expected: alias k=kubectl export do=&quot;--dry-r</summary>

~~~~text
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

 k create deployment

 k expose

 kubectl explain

 kubectl auth can-i

Because under stress:

automatic terminal habits
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Aliases_Print_Friendly_Colored.pdf#page=1)

</details>

### Page 2

<details>
<summary>&gt; remembering syntax BIG CKAD trick If you practice these aliases for 1–</summary>

~~~~text
 > remembering syntax

BIG CKAD trick
If you practice these aliases for 1–2 weeks before the exam, they become almost unconscious.

That’s where the real speed comes from.

Not Windows automation.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Aliases_Print_Friendly_Colored.pdf#page=2)

</details>
