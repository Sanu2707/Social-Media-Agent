function ProductivityInsights({

stats,

}){

const successRate=

stats.published===0

?0

:

Math.round(

(stats.published/

Math.max(stats.scheduled,1))

*100

);

return(

<div className="bg-white rounded-xl shadow p-5">

<h2 className="text-xl font-bold mb-4">

Insights

</h2>

<div className="space-y-4">

<div>

📄 Drafts

<strong>

{stats.drafts}

</strong>

</div>

<div>

📅 Scheduled

<strong>

{stats.scheduled}

</strong>

</div>

<div>

🚀 Published

<strong>

{stats.published}

</strong>

</div>

<div>

🎯 Completion

<strong>

{successRate}%

</strong>

</div>

</div>

</div>

);

}

export default ProductivityInsights;