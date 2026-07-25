function Status({

    label,

    status,

}){

return(

<div className="flex justify-between py-3 border-b">

<span>

{label}

</span>

<span

className={

status

?

"text-green-600"

:

"text-red-600"

}

>

{

status

?

"🟢 Online"

:

"🔴 Offline"

}

</span>

</div>

);

}

function SystemStatus(){

return(

<div className="bg-white rounded-xl shadow p-5">

<h2 className="text-xl font-bold mb-4">

System Status

</h2>

<Status

label="Database"

status={true}

/>

<Status

label="Scheduler"

status={true}

/>

<Status

label="Mock Publisher"

status={true}

/>

</div>

);

}

export default SystemStatus;