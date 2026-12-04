# loop-evals

A scratch consumer for the Software Factory eval set.

Whether a stage's pull request merges unattended or waits for a person is set stage by stage in `.agentic/profile.yml` (`branching.autoMerge`). Here every stage merges unattended once the merge gate and the required checks allow it: this is a merge-path repository, reset to its `eval-fixture` tag before each run.
