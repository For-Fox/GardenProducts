import './Modal.scss'
const Modal = ({ isOpen, onClose, product }) => {
    
  return (
    <div className='modal-container'>
      <h2>50% discount on product of the day!</h2>
      <span></span>
      <div className="modal-window"></div>
      <button>Add to cart</button>
    </div>
  )
}

export default Modal
