import './ModalOrder.scss'

const ModalOrder = ({close, isOpen}) => {
  if(isOpen === false) return null;
  return (
    <div className="modal-order">
      <div className="modal-order__content">
        <h1 className="modal-order__content__title">Congratulations! </h1>
        <p className="modal-order__content__text modal-order__content__text1">
          Your order has been successfully placed on the website.
        </p>
        <p className="modal-order__content__text">A manager will contact you shortly to confirm your order.</p>
        <button className="modal-order__content__button" onClick={close}>
          <svg width="44.000000" height="44.000000" viewBox="0 0 44 44" fill="none">
            <defs>
              <clipPath id="clip7102_25390">
                <rect id="ic x" rx="0.000000" width="42.166668" height="42.166668" transform="translate(0.916667 0.916667)" fill="white" fill-opacity="0" />
              </clipPath>
            </defs>
            <rect id="ic x" rx="0.000000" width="42.166668" height="42.166668" transform="translate(0.916667 0.916667)" fill="#FFFFFF" fill-opacity="0" />
            <g clip-path="url(#clip7102_25390)">
              <path id="Vector" d="M33 11L11 33" stroke="#FFFFF1" stroke-opacity="1.000000" stroke-width="3.666667" stroke-linejoin="round" stroke-linecap="round" />
              <path id="Vector" d="M11 11L33 33" stroke="#FFFFF1" stroke-opacity="1.000000" stroke-width="3.666667" stroke-linejoin="round" stroke-linecap="round" />
            </g>
          </svg>
        </button>


      </div>

    </div>
  )
}

export default ModalOrder