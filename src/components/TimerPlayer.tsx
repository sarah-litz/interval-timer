'use client'; 

import { useState, useRef, useEffect } from 'react';
import type { Interval, Effort } from "../lib/types";
import { totalSeconds, getPosition } from "../lib/timer"

type TimerPlayerProps = { intervals: Interval[] }
type TimerButtonProps = {
    isRunning: boolean; 
    isFinished: boolean; 
    isPaused: boolean;
    handleStart: ()=>void;
    handleReset: ()=>void;
    handlePause: ()=>void;
    handleResume: ()=>void;
}

function TimerButton({ isRunning, isFinished, isPaused, handleStart, handleReset, handlePause, handleResume}: TimerButtonProps){
    // start
    if (isRunning){ // mid-run button options
        return (
            <div>
                <button onClick={handlePause}>Pause</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        )
    }
    
    if (isFinished) { // finished running button options 
        return (
            <div>
                <button onClick={handleStart}>Restart Workout</button>
            </div>
        )
    }

    if (isPaused) {
        return (
            <div>
                <button onClick={handleResume}>Resume</button>
            </div>
        )
    }

    // neither running nor started, but intervals exist; show start buton 
    return (
        <div>
            <button onClick={handleStart}>Start Workout</button>
        </div>
    )
}

export default function TimerPlayer({ intervals }: TimerPlayerProps){ 
    
    // State and Refs
    const totalseconds = totalSeconds(intervals)
    const [now, setNow] = useState<number>(0)
    const [startedAt, setStartedAt] = useState<number | null>(null) 
    const [isRunning, setIsRunning] = useState<boolean>(false)

    // derived constants
    const elapsed = startedAt?(now - startedAt)/1000:0
    const currentInterval = getPosition(intervals, elapsed)
    const isFinished = startedAt !== null && currentInterval === null;
    const isPaused = startedAt !== null && currentInterval !== null && isRunning === false


    // useEffect to visually update the timer each second that passes 
    useEffect(() => {
        // setup: connect to the timer 

        console.log("effect setup, isRunning =", isRunning);


        if (!isRunning){
            return;
        }

        if (isFinished){
            setIsRunning(false)
            return;
        }

        
        // browser function setInterval (this isn't a react method)
        const id = setInterval(()=>setNow(Date.now()),250) // returns an id for the timer that we need in order to stop the timer later

        return () => { 
            console.log("effect cleanup")
            // cleanup (runs FIRST with old props and states) and again when component unmounts from the page. 
            clearInterval(id)
        }
        
    }, [isRunning, isFinished]); // re-runs this effect whenever isRunning or isFinished changes! 



    // Event Handers
    function handleStart() {
        const clickTime = Date.now()
        setStartedAt(clickTime)
        setNow(clickTime)
        setIsRunning(true)
        return;
    }

    function handlePause() {
        setIsRunning(false)
    }
    function handleResume() {
        if (startedAt === null) {
            return;
        }
        const clickTime = Date.now()
        const pauseElapsed = clickTime-now
        setNow(clickTime)
        setStartedAt(startedAt+pauseElapsed) // move up startedAt so our elapsed time is calculated correctly
        setIsRunning(true)
    }

    function handleReset() { 
        setIsRunning(false)
        setStartedAt(null)
        setNow(0)
    }


    if(currentInterval === null) {
        if (intervals.length === 0) {
            return <p> Add an interval to start </p> 
        } 
        else {
            return (
                <div>
                <h2>Workout Complete!</h2>
                <TimerButton 
                    isFinished={isFinished} 
                    isRunning={isRunning} 
                    isPaused={isPaused}
                    handleStart={handleStart} 
                    handleReset={handleReset} 
                    handlePause={handlePause}
                    handleResume={handleResume}
                ></TimerButton>
                </div>
            )
        }
    }

    const i = intervals[currentInterval.index]
    return (
        <section> 
            <p> Time Remaining in this Interval: {currentInterval.secondsRemaining}</p>
            
            <p>
                Total Time Remaining in Workout Plan: {totalseconds - elapsed}                
            </p>
            <p>
                Label: {i.label}
            </p>
            <p>
                Effort: {i.effort}
            </p>
            <p>Started at: {startedAt}</p>
            <TimerButton 
                isFinished={isFinished} 
                isRunning={isRunning} 
                isPaused={isPaused}
                handleStart={handleStart} 
                handleReset={handleReset} 
                handlePause={handlePause}
                handleResume={handleResume}
            ></TimerButton>            <p>Now: {now}</p>
            <p>Running: {isRunning ? "yes" : "no"}</p>
        </section>

    )
}