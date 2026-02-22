import styles from './PlayerCard.module.css'


// объявление  компонента 
function PlayerCard(props){
    return (
        <div className={styles.card}>
            <div className={styles.topIcons}>
                <div className={styles.leftColumn}>
                    <img src= {props.countryFlag} alt='flag' className={styles.flag}/>
                    <img src= {props.clubLogo} alt ='logo' className={styles.clubLogo}/>
                <div className= {styles.ratingPosition}>
                    <span className= {styles.rating}>{props.rating}</span>
                    <span className= {styles.position}>{props.position}</span>
                </div>
            </div>
        
            <div className= {styles.imageContainer}>
                <img src= {props.playerImage} alt = {props.name} className= {styles.playerImage}/>
            </div>
        </div>
            
            <h2 className= {styles.name}>{props.name}</h2>
            <div className={styles.statsContainer}>
                {props.stats.map((stat,index)=> (
                    <div key ={index} className= {styles.statsRow}>
                        <span className = {styles.statLabel}>{stat.label}</span>
                        <span className = {styles.statValue}>{stat.value}</span>
                    </div>                   
                ))}
            </div>
            

        </div>
    )
}

export default PlayerCard;






   