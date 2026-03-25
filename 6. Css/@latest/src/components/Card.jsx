import React from 'react'
import styles from './Card.module.css'

const Card = ({title,desc}) => {
  return (
    <div className={styles.card}>

        <h2 className={styles.title}>{title}</h2>

        <p>{desc}</p>

        <button className={styles.button}>Read More</button>
      
    </div>
  )
}

export default Card
