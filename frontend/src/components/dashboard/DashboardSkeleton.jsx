function Box(){

return(

<div

className="

bg-gray-200

animate-pulse

rounded-xl

h-32

"

/>

);

}

function DashboardSkeleton(){

return(

<div className="space-y-6">

<div className="grid grid-cols-3 gap-6">

<Box/>

<Box/>

<Box/>

</div>

<div className="grid grid-cols-2 gap-6">

<Box/>

<Box/>

</div>

<div className="grid grid-cols-2 gap-6">

<Box/>

<Box/>

</div>

</div>

);

}

export default DashboardSkeleton;