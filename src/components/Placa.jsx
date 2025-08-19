import React from 'react'

const Placa = ({acertos, erros}) => {
  return (
    <div className="Card text-container shadow p-3 mb-3 bg-body rounded">
        <div className="card-header">Placa ao vivo </div>
      <div className="card-body">
      <h5 className="card-title">Acertos:{acertos}</h5>
       <h5 className='card-title text-danger'>Erros:{erros}</h5>
       
        </div>
      </div>
   
  )
}

export default Placa