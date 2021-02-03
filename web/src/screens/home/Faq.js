import React, { useState } from 'react'
import styled from 'styled-components'
import AccordionItem from './AccordionItem'

const questions = [
  {
    question: 'What makes SimplifyREI different then other CRMs?',
    answer: 'SimplifyREI emphasizes on automating your business as much as possible. We care about our users doing deals and spending less time frustrated in front of a computer. ',
  },
  {
    question: 'Do you offer support?',
    answer: 'Yes. SimplifyREI Concierge is available to fix any technical issues or create modifications as needed. We understand every business operates differently and try to be as flexible as possible to our users needs.'
  },
  {
    question: 'Does SimplifyREI generate my leads?',
    answer: 'You are responsible for your own marketing. SimplifyREI will be the headquarters for all of your marketing with several customizations and one click automations.'
  },
  {
    question: "I currently use another CRM. Am I able to transfer my existing data to SimplifyREI?",
    answer: 'Yes. SimplifyREI will export your existing data and transfer it into our system as needed. Please send an email to admin@simplifyrei.net and we will coordinate the safe transfer of your data.'
  }
]

function Faq({}) {
  const [active, setActive] = useState([])

  function handleToggle(i) {
    if (active.includes(i)) {
      setActive(active.filter(x => x !== i))
      return
    }

    setActive([...active, i])
  }

  return (
    <div style={{ display: 'block' }}>
      {questions.map((item, i) => (
        <div onClick={() => handleToggle(i)}>
          <AccordionItem isActive={active.includes(i)} key={i} item={item} idx={i} />
        </div>
      ))}
    </div>
  )
}

export default Faq
