export const cppConcepts = [
{title:'Program Structure',priority:'Core',idea:'main() is where the program starts.',example:'#include <iostream>\nusing namespace std;\nint main(){ cout << "Hello"; return 0; }',visual:'include → main → logic → return 0',trainExample:'Initialize and run a small simulator.'},
{title:'Variables',priority:'Core',idea:'Store values that change over time.',example:'int speed = 60;\ndouble position = 0.0;\nbool braking = false;',visual:'speed → 60',trainExample:'Track speed, position, and brake state.'},
{title:'Conditionals',priority:'Core',idea:'Make decisions.',example:'if(speed > limit){ cout << "Too fast"; }',visual:'true branch / false branch',trainExample:'Flag unsafe braking.'},
{title:'Loops',priority:'Core',idea:'Repeat work.',example:'for(int i=0; i<10; i++){ cout << i; }',visual:'repeat until condition false',trainExample:'Run a time-step simulation.'},
{title:'Functions',priority:'Core',idea:'Reusable logic.',example:'double calc(double speed,double time){ return speed*time; }',visual:'input → function → output',trainExample:'Calculate distance or braking.'},
{title:'Structs vs Classes',priority:'Simulator Important',idea:'Structs for simple data; classes for behavior.',example:'struct Position { double x; double y; };\nclass Train { public: void brake(); };',visual:'struct=data / class=data+behavior',trainExample:'Position struct, Train class.'},
{title:'Stack vs Heap',priority:'Simulator Important',idea:'Stack is automatic; heap is dynamic.',example:'int speed = 60; // stack\nTrain* t = new Train(); delete t;',visual:'stack local / heap dynamic',trainExample:'Predictable memory matters in simulation.'},
{title:'Smart Pointers',priority:'Simulator Important',idea:'Manage heap memory safely.',example:'unique_ptr<Train> t = make_unique<Train>();',visual:'owned object cleans itself',trainExample:'Avoid leaks in dynamic simulator objects.'},
{title:'Enums',priority:'Simulator Important',idea:'Named limited states.',example:'enum TrainState { STOPPED, MOVING, BRAKING };',visual:'state is one known value',trainExample:'Represent train state.'},
{title:'Time Delta',priority:'Simulator Important',idea:'Time passed since last update.',example:'position += speed * deltaTime;',visual:'movement per frame/tick',trainExample:'Stable movement across frame timing.'}
];
