import { useState } from 'react'
import './App.css'

const data = [
  {
    id: 1,
    question: 'What is Blockchain?',
    answers:
      'The blockchain is a distributed database of records of all transactions or digital events that have been executed and shared among participating parties. Each transaction is verified by the majority of participants of the system.',
  },
  {
    id: 2,
    question: 'How does Blockchain Technology Work?',
    answers:
      'One of the famous use of Blockchain is Bitcoin. Bitcoin is a cryptocurrency and is used to exchange digital assets online. Bitcoin uses cryptographic proof instead of third-party trust for two parties to execute transactions over the Internet. Each transaction protects through a digital signature.',
  },
  {
    id: 3,
    question: 'What are the benefits of Blockchain?',
    answers: 'Time-saving, Cost-saving, Tighter security, Collaboration, Reliability',
  },
  {
    id: 4,
    question: 'What are the Types of Blockchain?',
    answers: 'Public Blockchain, Private Blockchain, Hybrid Blockchain, Consortium Blockchain',
  },
  {
    id: 5,
    question: 'What is Peer-to-Peer in Blockchain?',
    answers:
      'In a blockchain network, peers are nodes or computers that are equally powerful and execute the same functions. Blockchain is a P2P network that acts as a decentralized ledger for one or more digital assets, which refers to a decentralized peer-to-peer system where each computer keeps a complete copy of the ledger and verifies its authenticity with other nodes to guarantee the data is accurate.',
  },
  {
    id: 6,
    question: 'What is Blockchain Hash Function?',
    answers:
      'A hash function takes an input string (numbers, alphabets, media files) of any length and transforms it into a fixed length. The fixed bit length can vary (like 32-bit or 64-bit or 128-bit or 256-bit) depending on the hash function which is being used. The fixed-length output is called a hash. This hash is also the cryptographic byproduct of a hash algorithm.',
  },
]

const FaqItem = ({ question, answers }) => {
  const [show, setShow] = useState(false)
  const toggleShow = () => {
    setShow(!show)
  }

  return (
    <div className={`faq-item ${show ? 'active' : ''}`}>
      <div className="faq-questions" onClick={toggleShow}>
        {question}
      </div>
      {show && (
        <div className="faq-answer-body">
          <div className="faq-answers">{answers}</div>
        </div>
      )}
    </div>
  )
}

const FaqAccordions = ({ data }) => {
  return (
    <div className='faq-accordion'>
      <h1>FAQs</h1>
      {data.map((item) => (
        <FaqItem key={item.id} question={item.question} answers={item.answers} />
      ))}
    </div>
  )
}

function App() {
  return (
    <div className="App">
      <FaqAccordions data={data} />
    </div>
  )
}

export default App
