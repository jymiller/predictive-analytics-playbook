# Predictive Analytics Playbook

A practical guide to designing predictive analytics projects before picking a platform or a model.

Start with a decision someone can act on. Define how early the prediction must arrive, what action it could trigger, and what evidence would justify changing the current process. Then write the experiment once and let teams implement it on their own platforms.

## Start here

1. [Write the experiment brief](design/experiment-brief.md). Agree on the decision, the data available at scoring time, and what success costs.
2. [Walk through predictive maintenance](examples/predictive-maintenance.md). Replay historical events and ask which assets a shop would have inspected before a repair.
3. [Build on your platform](implementations/README.md). Keep the inputs, prediction contract, and evaluation consistent so results can be compared.

## Research

[What’s worth predicting?](research/fleet-maintenance-value-case.md) uses two public transit cases, Albany and Ravenna, to show how to choose a failure worth preventing before choosing a model.

## What is here today

This is a design and evaluation playbook. The [local Python replay](implementations/python/README.md) runs on fictional data. There is no deployed model, required cloud platform, or client data. The example links to public benchmark data without copying it into the repository.
