import { useState } from 'react'

export function FAQItem({ question, children }) {
  return (
    <details
      style={{
        borderBottom: '1px solid var(--color-rule)',
        paddingBottom: 'var(--space-3)',
        marginBottom: 'var(--space-3)',
      }}
    >
      <summary
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-h4)',
          cursor: 'pointer',
          listStyle: 'none',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 'var(--space-2) 0',
        }}
      >
        {question}
        <span aria-hidden="true" style={{ fontSize: 'var(--text-body)', marginLeft: 'var(--space-2)' }}>+</span>
      </summary>
      <div
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-body)',
          lineHeight: 'var(--leading-body)',
          color: 'var(--color-ink-soft)',
          paddingTop: 'var(--space-2)',
          maxWidth: 'var(--width-prose)',
        }}
      >
        {children}
      </div>
    </details>
  )
}

export default function FAQ({ items }) {
  if (!items || items.length === 0) return null

  return (
    <div>
      {items.map((item, index) => (
        <FAQItem key={index} question={item.question}>
          <p>{item.answer}</p>
        </FAQItem>
      ))}
    </div>
  )
}
