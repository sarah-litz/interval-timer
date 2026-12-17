'use client'; 

import { useState } from 'react';
import PlanBuilder  from "./PlanBuilder"
import TimerPlayer from "./TimerPlayer"
import type { Interval } from "../lib/types"


export default function IntervalTimerApp() {

    const [intervals, setIntervals] = useState<Interval[]>([])


    return (
        <section className="space-y-3">
            <PlanBuilder intervals={intervals} setIntervals={setIntervals}/>
            <TimerPlayer intervals={intervals}/>
        </section>
    )
}