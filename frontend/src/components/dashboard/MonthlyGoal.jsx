function MonthlyGoal({
    published,
}){

const goal=20;

const progress=

Math.min(

(published/goal)*100,

100

);

return(

<div className="bg-white rounded-xl shadow p-5">

<h2 className="text-xl font-bold mb-4">

Monthly Goal

</h2>

<p>

{published}

/

{goal}

Posts

</p>

<div className="w-full bg-gray-200 rounded-full h-3 mt-4">

<div

className="bg-green-600 h-3 rounded-full"

style={{

width:`${progress}%`

}}

>

</div>

</div>

<p className="mt-3 text-gray-500">

{progress.toFixed(0)}%

Completed

</p>

</div>

);

}

export default MonthlyGoal;