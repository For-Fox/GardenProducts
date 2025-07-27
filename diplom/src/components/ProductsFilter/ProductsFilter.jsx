import { useState } from 'react'
import './ProductsFilter.scss'
import CustomCheckbox from '../customCheckBox/customCheckbox'

const isNumber = (text) => {  // Проверяет может ли быть текст числом, если это читабельное число то return true
   return !Number.isNaN(+text)
}
  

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
    } // Обновляет фильтры и запускает фильтрацию товаров

    const handleChangeFrom = (e) => {
        const text = e.target.value; // Получаем текст из input
        const is = isNumber(text) // Проверяем: число ли это?
        if(is) { 
            setFrom(text);   // Обновляем локальное состояние
            onFilterProducts('from', text) // Вызываем функцию фильтрации
        }
    }

    const handleChangeTo = (e) => {
        const text = e.target.value;
        const is = isNumber(text)
        if(is) {
            setTo(text);
            onFilterProducts('to', text)
        }
    }

    const handleChangeDiscount = (is) => {
        onFilterProducts('isDiscount', is) // передаёт фильтр родителю
        setIsDiscount(is);
    }

    const handleTypeProducts = (e) => {
        onSortProducts(e.target.value) // Передаём родителю тип сортировки (например: 'low', 'high', 'a-z')
        setTypeProducts(e.target.value); // Обновляем локальное состояние выбранного типа сортировки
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