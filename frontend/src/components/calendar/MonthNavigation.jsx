function MonthNavigation({
    currentMonth,
    onPrevious,
    onNext,
}) {
    return (

<div className="flex justify-between items-center mb-8">

<button
onClick={onPrevious}
className="px-4 py-2 border rounded"
>

← Previous

</button>

<h2 className="text-2xl font-bold">

{currentMonth}

</h2>

<button
onClick={onNext}
className="px-4 py-2 border rounded"
>

Next →

</button>

</div>

    );
}

export default MonthNavigation;