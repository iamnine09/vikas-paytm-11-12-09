import React, { useEffect, useState } from 'react';
import './ProductFilter.css'
import Header from '../../components/Header';
import { API_REQUEST } from '../../Layout';
import { useLocation, useNavigate } from 'react-router';
import { BASE_IMAGE_URL } from '../../routes/BackendRoute';
import { pipGetAccessToken } from '../../Layout/pip';

const ProductFilter = () => {
    const navigate = useNavigate();
    const { state } = useLocation();
    const [isLoader, setIsLoader] = useState(false);
    const [productList, setProductList] = useState([]);
    const [productBrand, setProductBrand] = useState([]);
    const [productCategory, setProductCategory] = useState([]);
    const [] = useState({
        category_ids: [],
        brand_ids: []
    });

    useEffect(() => {
        handleGetProductCategoryList();
        handleGetProductByCategory(state?.data);
        handleGetProductBrandList();
    }, [state]);

    const handleGetProductList = async () => {
        setIsLoader(true);
        try {
            const response = await API_REQUEST({
                url: `users/ecommerce/products/get-products`,
                method: "GET",
            });
            setIsLoader(false);
            setProductList(response?.data || []);
        } catch (err) {
            setIsLoader(false);
        };
    };

    const handleGetProductCategoryList = async () => {
        setIsLoader(true);
        const response = await API_REQUEST({
            mehtod: "GET",
            url: 'seller/ecommerce/products/get-all-categories',
            isErrorToast: false,
            isSuccessToast: false
        });
        setProductCategory(response?.categories || []);
        setIsLoader(false);
    };

    const handleGetProductBrandList = async () => {
        setIsLoader(true);
        const response = await API_REQUEST({
            mehtod: "GET",
            url: 'users/ecommerce/products/get-all-brands',
            isErrorToast: false,
            isSuccessToast: false
        });
        setProductBrand(response?.data || []);
        setIsLoader(false);
    };

    const handleGetProductByCategory = async (id) => {
        if (id != "All") {
            try {
                const response = await API_REQUEST({
                    url: `users/ecommerce/products/search-by-category/${id}`,
                    method: "GET",
                });
                setProductList(response?.data || []);
            } catch (err) { };
        } else {
            handleGetProductList();
        };
    };

    const handleAddToCartProduct = async (item) => {
        const token = pipGetAccessToken();
        if (!token) {
            navigate("/login-now");
        } else {
            console.log({ item: item });
            try {
                const data = {
                    product_id: item?.id,
                    quantity: item?.cart_quantity != 0 ? item?.cart_quantity + 1 : 1,
                };
                const response = await API_REQUEST({
                    method: "POST",
                    url: `users/ecommerce/carts/add-to-cart`,
                    data: data
                });
            } catch (err) { };
        };
    };


    return (
        <div class="page">
            <div class="content">
                <Header
                    productCategory={productCategory}
                    category={state?.data}
                />
                <div class="category-page">
                    <div class="category-body">
                        <div class="category-sidebar">
                            <h3 class="f-title">Filters</h3>
                            {productCategory?.length != 0 &&
                                <div class="filter-block">
                                    <h4>Category</h4>
                                    {productCategory?.map((item) => (
                                        <label className='text-capitalize'><input type="checkbox" /> {item?.name || ""}</label>
                                    ))}
                                </div>
                            }
                            {productBrand?.length != 0 &&
                                <div class="filter-block">
                                    <h4>Brand</h4>
                                    {productBrand?.map((item) => (
                                        <label className='text-capitalize'><input type="checkbox" /> {item?.name || ''}</label>
                                    ))}
                                </div>
                            }
                            <div class="filter-block">
                                <h4>Price</h4>
                                <label><input type="checkbox" /> Under $100</label>
                                <label><input type="checkbox" /> $100 – $500</label>
                                <label><input type="checkbox" /> $500 – $1000</label>
                                <label><input type="checkbox" /> Above $1000</label>
                            </div>
                        </div>
                        <div class="category-content">
                            <div class="category-sortbar">
                                <div class="sort-left">
                                    <span>Showing 1–20 of 500 results</span>
                                </div>
                                <div class="sort-right">
                                    <select>
                                        <option>Sort by: Featured</option>
                                        <option>Price: Low to High</option>
                                        <option>Price: High to Low</option>
                                        <option>Newest Arrivals</option>
                                        <option>Customer Rating</option>
                                    </select>
                                </div>
                            </div>
                            <div class="category-products">
                                {productList?.length != 0 &&
                                    productList?.map((item) => (
                                        <div class="product-card-v1">
                                            <img src={item?.image?.file_path ? `${BASE_IMAGE_URL}${item?.image?.file_path}` : "https://images.pexels.com/photos/18105/pexels-photo.jpg"} data-sub-feature="products_listing" />
                                            <p class="p-cat">{item?.brand_name || ""}</p>
                                            <h4 class="p-title">{item?.title || ""}</h4>
                                            <p class="p-price">${item?.price || 0}</p>
                                            <button class="p-btn" data-sub-feature="add_to_cart" onClick={() => handleAddToCartProduct(item)}>Add to Cart</button>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="footer-v1">
                    <div class="footer-main">
                        <div class="f-col">
                            <img src="https://api.creativethoughts.ai/builderProjectLogo/Amazon-1755843243024.svg" class="f-logo" />
                            <p class="f-text">
                                Your trusted platform for products, services, and digital experiences.
                            </p>
                            <div class="f-social">
                                <a>🌐</a>
                                <a>🐦</a>
                                <a>📘</a>
                                <a>📸</a>
                            </div>
                        </div>
                        <div class="f-col">
                            <h4 class="f-title">Company</h4>
                            <a>About Us</a>
                            <a>Careers</a>
                            <a>Press</a>
                            <a>Blog</a>
                        </div>
                        <div class="f-col">
                            <h4 class="f-title">Support</h4>
                            <a>Help Center</a>
                            <a>Contact Us</a>
                            <a>Returns</a>
                            <a>Track Order</a>
                        </div>
                        <div class="f-col">
                            <h4 class="f-title">Legal</h4>
                            <a>Terms & Conditions</a>
                            <a>Privacy Policy</a>
                            <a>Cookie Policy</a>
                            <a>Shipping Policy</a>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <p>© 2025 Your Company. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default ProductFilter;