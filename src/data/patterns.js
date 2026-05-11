export const patterns = [
{name:'Loop Through Everything',when:'Every item must be checked.',visual:'[4][8][2][9]\n ↑  ↑  ↑  ↑',template:'for (int i = 0; i < items.size(); i++) { }',trainExample:'Check every railcar/event.'},
{name:'Two Pointers',when:'Compare or change both ends.',visual:'[r][a][c][e][c][a][r]\n ↑                 ↑',template:'int left=0; int right=s.length()-1; while(left<right){}',trainExample:'Compare route start/end checkpoints.'},
{name:'Frequency Map',when:'Count occurrences.',visual:'brake → 3\nsignal → 2',template:'unordered_map<string,int> counts; counts[item]++;',trainExample:'Count event or defect types.'},
{name:'Stack / LIFO',when:'Newest item first.',visual:'Top\n[last]\n[first]',template:'stack<string> s; s.push(x); s.top(); s.pop();',trainExample:'Undo simulator commands.'},
{name:'Queue / FIFO',when:'Oldest item first.',visual:'front → [T1][T2][T3]',template:'queue<string> q; q.push(x); q.front(); q.pop();',trainExample:'Process tickets/events in order.'},
{name:'State Machine',when:'System moves through defined states.',visual:'Stopped → Boarding → Departing → Moving → Braking',template:'enum TrainState { STOPPED, MOVING, BRAKING };',trainExample:'Model a train lifecycle.'},
{name:'Simulation Loop',when:'Deterministic update cycle.',visual:'Input → Physics → State → Render',template:'while(running){ readInput(); updatePhysics(dt); updateState(); render(); }',trainExample:'Update train speed/position every tick.'}
];
