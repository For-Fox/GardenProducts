import { useState } from 'react'
import './ProductsFilter.scss'
import CustomCheckbox from '../customCheckBox/customCheckbox'

const ProductsFilter = ({ filterProducts, onSortProducts, isDiscount = true }) => {
    const [from, setFrom] = useState("")
    const [to, setTo] = useState("")
    const [isDiscout, setIsDiscount] = useState(false)
    const [typeProducts, setTypeProducts] = useState('');

    const onFilterProducts = (key, value) => {
        filterProducts({
            from,
            to,
            isDiscout,
            [key]: value
        })
    }

    const handleChangeFrom = (e) => {
        setFrom(e.target.value);
        onFilterProducts('from', e.target.value)
    }

    const handleChangeTo = (e) => {
        onFilterProducts('to', e.target.value)
        setTo(e.target.value);
    }

    const handleChangeDiscount = (is) => {
        onFilterProducts('isDiscount', is)
        setIsDiscount(is);
    }

    const handleTypeProducts = (e) => {
        onSortProducts(e.target.value)
        setTypeProducts(e.target.value);
    }

    return (
        <div className='productsFilter'>

            <div className='productsFilter__priceRange'>
                <p className='productsFilter__title'>Price</p>
                <input onChange={handleChangeFrom} value={from} className='productsFilter__price' pattern='[1-9][0-9]*' type="text" inputMode='numeric' placeholder="from" />
                <input onChange={handleChangeTo} value={to} className='productsFilter__price' type="text" inputMode='numeric' placeholder="to" />
            </div>

            {isDiscount && <div className='productsFilter__discount'>
                <p className='productsFilter__label'>
                    Discounted items
                </p>
                <CustomCheckbox onChange={handleChangeDiscount} checked={isDiscout} />
            </div>}

            <div className='productsFilter__sort'>
                <p className='productsFilter__title'>Sorted</p>
                <select onChange={handleTypeProducts} value={typeProducts} className='productsFilter__select'>
                    <option value="">by default</option>
                    <option value="low">price: high-low</option>
                    <option value="hight">price: low-high</option>
                    <option value="a-z">alphabetical: A to Z</option>
                </select>
            </div>

        </div>
    )
}

export default ProductsFilter