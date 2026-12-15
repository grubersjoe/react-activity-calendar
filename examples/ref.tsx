import { useEffect, useRef } from 'react'

const calendarRef = useRef<HTMLElement>(null)

useEffect(() => {
  console.log(calendarRef.current)
}, [])

<ActivityCalendar data={data} ref={calendarRef} />
