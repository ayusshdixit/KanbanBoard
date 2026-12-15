import Card from './Card'  

export default function Column({column , cards}) {
return (
  <>
  <div className='w-72 rounded-xl bg- bg-neutral-100 p-3'>
     <h2 className=' mb-3 font-semibold'>{column.title}</h2>
     {cards.map((card) => {
      return <Card key={card.id} card={card}/>
    })}
    </div>
  </>
)
}



