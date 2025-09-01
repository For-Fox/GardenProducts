import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './search.scss';
import { fetchProducts } from '../../store/features/productsSlice';
import NavigationHistory from '../../components/navigationHistory/NavigationHistory';
import ProductCard from '../../components/products/ProductCard';

const Search = () => {
    const [query, setQuery] = useState('');
    const dispatch = useDispatch();

    const products = useSelector(state => state.products.products);
    const loading = useSelector(state => state.products.loading);

    const [filteredResults, setFilteredResults] = useState({
        products: []
    });

    useEffect(() => {
        if (!loading && products.length === 0) {
            dispatch(fetchProducts());
        }

        if (query.length >= 2) {
            const filteredRecipes = products.filter(product =>
                product.title.toLowerCase().includes(query.toLowerCase())
            );
            setFilteredResults({
                products: filteredRecipes,
            });
        } else {
            setFilteredResults({ products: [] });
        }
    }, [dispatch, products, query, loading]);

    const handleChange = (e) => {
        setQuery(e.target.value);
    };

    let message = null;

    if (query.length === 1) {
        message = "Type at least 2 characters to start searching";
    } else if (query.length >= 2 && filteredResults.products.length === 0) {
        message = "No products found";
    }

    const history = [
        { text: "Main page", to: '/' },
        { text: "Search", to: '/products' }
    ];

    return (
        <div className='container'>
            <div className='search'>
                <NavigationHistory histores={history} />
                <div className='search__title'>Search products</div>
                <input
                    type="text"
                    value={query}
                    onChange={handleChange}
                    placeholder="Search products"
                    className='search__input'
                />
            </div>

            {message && (
                <div className="search__message">
                    <h2>{message}</h2>
                </div>
            )}
            {filteredResults.products.length > 0 && (
                <>
                    <div className="search__results">
                        {filteredResults.products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Search;