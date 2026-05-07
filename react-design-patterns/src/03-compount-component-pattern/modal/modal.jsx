import React from 'react'

const modal = ({children , isOpen , onClose}) => {
  return (
   <>
   <div>
    {children}
   </div>
   </>
  )
}


function ModalHeader({children}){
    return(
        <>
        <div>
            {children}
        </div>
        </>
    )
}

function ModalBody({children}){
    return(
        <>
        <div>
            {children}
        </div>
        </>
    )
}

function ModalFooter({children}){
    return(
        <>
        <div>
            {children}
        </div>
        </>
    )
}

modal.Header = ModalHeader;
modal.Body = ModalBody;
modal.Footer = ModalFooter;

export default modal
