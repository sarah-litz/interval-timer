'use client'; 

import type { Interval, Effort } from "../lib/types";
import { totalSeconds } from "../lib/timer";
import { useState } from 'react';


const EFFORT_OPTIONS: Effort[] = ["easy", "moderate", "hard", "sprint"];

type IntervalRowProps = {
  interval: Interval;
  handleDeleteInterval: (id: string) => void;
  onSaveEdit: (interval: Interval) => void;
};

type IntervalsProps = {
  intervals: Interval[];
  setIntervals: React.Dispatch<React.SetStateAction<Interval[]>>
}

function IntervalRow({ interval, handleDeleteInterval, onSaveEdit }: IntervalRowProps) {

  const [isEditing, setIsEditing] = useState<boolean>(false)
  const [draftIntervalLabel, setDraftIntervalLabel] = useState(interval.label)
  const [draftIntervalTime, setDraftIntervalTime] = useState<number>(interval.seconds)
  const [draftIntervalEffort, setDraftIntervalEffort] = useState<Effort>(interval.effort)

  function handleSave() { 
    const seconds = Number(draftIntervalTime)
    const label = draftIntervalLabel.trim(); 

    if (Number.isNaN(seconds) || seconds <= 0 || label.trim() == "") return;

    const newInterval: Interval =  {id: interval.id, label: label, seconds:seconds, effort:draftIntervalEffort}
    onSaveEdit(newInterval)
    setIsEditing(false)
  }

  function handleEdit() { 
    // reset values if there were any stored from a previous edit 
    // start editing 
      setDraftIntervalLabel(interval.label);
      setDraftIntervalTime(interval.seconds);
      setDraftIntervalEffort(interval.effort);
      setIsEditing(true);
  }


  if (isEditing) {
    return (
      <li className="flex justify-between rounded border p-3">
        <label>
          Label:
          <input value={draftIntervalLabel} onChange={e => setDraftIntervalLabel(e.target.value)}/>
        </label>
        <label>
          Time:
          <input value={draftIntervalTime}  type="number" min="1" onChange={e => setDraftIntervalTime(e.target.valueAsNumber)}/>
        </label>
        <select value={draftIntervalEffort} onChange={(e) => setDraftIntervalEffort(e.target.value as Effort)}>
          Effort:
            {EFFORT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
        </select>
        <button onClick={handleSave}>Save</button>
        <button onClick={() => setIsEditing(false)}>
          Cancel
        </button>
      </li>
    )

  }
  return (
      <li className="flex justify-between rounded border p-3">
        <span>{interval.label}</span>
        <span>
          {interval.seconds}s · {interval.effort}
        </span>
        <button onClick={() => handleDeleteInterval(interval.id)}>
          Delete
        </button>
        <button onClick={handleEdit}>
          Edit
        </button>
      </li>
  );
}


export default function PlanBuilder({intervals, setIntervals}: IntervalsProps) {
  
  const [intervalLabel, setIntervalLabel] = useState('')
  const [intervalTime, setIntervalTime] = useState<number>(0.0)
  const [intervalEffort, setIntervalEffort] = useState<Effort>("easy")
  
  function handleDeleteInterval( idToRemove: string ){ 
    const newIntervals = (prevItems: Interval[]) => prevItems.filter((item: Interval) => item.id !== idToRemove)
    setIntervals(newIntervals)
  }

  function handleEditedInterval ( interval: Interval ){ 
    const newIntervals = (prevItems: Interval[]) => prevItems.map((item: Interval) => (item.id === interval.id ? {...interval} : {...item}))
    setIntervals(newIntervals)
  }

  function handleNewInterval(e: React.FormEvent<HTMLFormElement>){
      e.preventDefault()

      const seconds = Number(intervalTime)
      const label = intervalLabel.trim()
      if (Number.isNaN(seconds) || seconds <= 0 || label == "") return;

      setIntervals([...intervals, {id: crypto.randomUUID(), label: label, seconds:seconds, effort:intervalEffort}])
    
      setIntervalLabel("");
      setIntervalTime(0.0);
      setIntervalEffort("easy");
    }

    return (
        <section className="space-y-3">
            <h2 className="text-xl font-semibold">Your plan</h2>
            <ul className="space-y-2">
            {intervals.map((interval) => (
                <IntervalRow key={interval.id} interval={interval} handleDeleteInterval={handleDeleteInterval} onSaveEdit={handleEditedInterval}/>
            ))}
            </ul>
            <form onSubmit={handleNewInterval}>
              <label>
                Label:
                <input value={intervalLabel} onChange={e => setIntervalLabel(e.target.value)}/>
              </label>
              <label>
                Time: <input value={intervalTime} type="number" min="1" onChange={e => setIntervalTime(e.target.valueAsNumber)}/>
              </label>
              <select value={intervalEffort} onChange={(e) => setIntervalEffort(e.target.value as Effort)}>
                Effort:
                  {EFFORT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
              </select>
              <button type="submit">
              + Interval
              </button>
            </form>
        <p>Total: {totalSeconds(intervals)} seconds</p>
        </section>
    );
}