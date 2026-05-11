export const sdlcStrategies = [
{title:'Single Codebase + Configuration',pain:'Client-specific branches create duplicated work and missed patches.',solution:'Shared core with config, feature flags, or plugins.',script:'I would separate truly client-specific behavior from behavior that can be configuration-driven.'},
{title:'Feature Branching + Pull Requests',pain:'Direct changes to main increase risk.',solution:'Feature branches and PR review.',script:'PRs are not bureaucracy; they preserve shared understanding.'},
{title:'Staging / Bake-In',pain:'Local success does not prove simulator stability.',solution:'Promote through staging/QA with realistic scenarios.',script:'Simulator changes should bake before release, especially with physics, I/O, or third-party controls.'},
{title:'Automated Testing',pain:'Manual regression testing misses things.',solution:'Unit/regression tests for calculations and state transitions.',script:'If braking logic changes, tests should prove expected distances still match known scenarios.'},
{title:'Documentation Ownership',pain:'Tribal knowledge makes maintenance fragile.',solution:'Doxygen-style docs, architecture notes, release notes.',script:'If only one person understands braking logic, that is a team vulnerability.'}
];
export const talkingPoints = [
{title:'Why I fit',bullets:['I understand rail as a domain.','I have real-time data and edge-to-hub experience.','I bridge hardware/software/data workflows.','I am moldable and actively building C++ depth.','I think in systems, release control, and maintainability.']},
{title:'Maintenance Nightmare Response',bullets:['Identify shared core vs client-specific behavior.','Move differences into config/feature flags.','Use PR review and release notes.','Stage/bake changes before release.','Document ownership and logic.']},
{title:'Legacy Code Response',bullets:['Read first, change carefully.','Add tests around current behavior.','Document before refactor.','Refactor in small reversible steps.']},
{title:'Unreal 5 Response',bullets:['I am not positioning as a 3D artist.','I understand simulation state drives visuals.','Weather, traction, braking, and signals should affect environment.','My value is logic/data/reliable behavior.']}
];
