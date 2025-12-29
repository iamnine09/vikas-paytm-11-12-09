import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import './ProductListing.css'
import axios from 'axios';
import { BASE_IMAGE_URL, BASE_URL } from '../../routes/BackendRoute';
import Header from '../../components/Header';
import { pipGetAccessToken } from '../../Layout/pip';
import { API_REQUEST } from '../../Layout';

const ProductListing = () => {
    const navigate = useNavigate();

    const [searchFilter, setSearchFilter] = useState("");
    const [productList, setProductList] = useState([]);

    const [productCategory, setProductCategory] = useState([]);
    const [isLoader, setIsLoader] = useState(false);

    const handleGetProductList = () => {
        try {
            setIsLoader(true);
            axios({
                method: "GET",
                url: `${BASE_URL}users/ecommerce/products/get-products`
            }).then((res) => {
                setIsLoader(false);
                setProductList(res?.data?.data || []);
            }).catch((err) => {
                setIsLoader(false);
            });
        } catch (err) { };
    };

    const handleGetProductCategoryList = async () => {
        try {
            setIsLoader(true);
            const response = await API_REQUEST({
                mehtod: "GET",
                url: 'seller/ecommerce/products/get-all-categories',
                isErrorToast: false,
                isSuccessToast: false
            });
            setProductCategory(response?.categories || []);
            setIsLoader(false);
        } catch (err) { };
    };

    useEffect(() => {
        handleGetProductList();
        handleGetProductCategoryList();
    }, []);

    const paginatedList = productList?.filter((item) => searchFilter ? item?.title?.toLowerCase()?.includes(searchFilter?.toLowerCase()) : item);

    const handleAddToCartProduct = async (item) => {
        const token = pipGetAccessToken();
        if (!token) {
            navigate("/login-now");
        } else {
            try {
                const data = {
                    product_id: item?.id,
                    quantity: 1,
                };
                const response = await API_REQUEST({
                    method: "POST",
                    url: `users/ecommerce/carts/add-to-cart`,
                    data: data
                });
            } catch (err) { };
        };
    };

    // if (isLoader) {
    //     return "Loader"
    // };
    return (
        <div>
            {/* <div className="content"> */}
            <Header
                productCategory={productCategory}
                searchFilter={searchFilter}
                setSearchFilter={setSearchFilter}
            />
            <div className="real-banner">
                <div className="rb-left">
                    <h1 className="rb-title">Exclusive Deals Just for You</h1>
                    <p className="rb-sub">Shop top products across all categories and save big today.</p>
                    <button className="rb-btn">Shop Now</button>
                </div>
                <div className="rb-right">
                    <div className="rb-img-box">
                        <img src="https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=500" />
                    </div>
                    <div className="rb-img-box">
                        <img src="https://images.pexels.com/photos/2528119/pexels-photo-2528119.jpeg?auto=compress&cs=tinysrgb&w=500" />
                    </div>
                    <div className="rb-img-box">
                        <img src="https://images.pexels.com/photos/7156883/pexels-photo-7156883.jpeg?auto=compress&cs=tinysrgb&w=500" />
                    </div>
                </div>
            </div>
            <div className="product-grid-v2">
                {paginatedList?.length != 0 &&
                    paginatedList?.map((item) => (
                        <div className="pg-card">
                            <div className='ct_cursor_pointer' onClick={() => navigate('/product-details', { state: { data: item, productCategory: productCategory } })}>
                                <img src={item?.image?.file_path ? `${BASE_IMAGE_URL}${item?.image?.file_path}` : "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400&h=400"} data-sub-feature="product_detail" />
                                <p className="pg-cat">{item?.brand_name || ""}</p>
                                <h3 className="pg-name">{item?.title || ""}</h3>
                                <p className="pg-price">${item?.price || 0}</p>
                                {parseInt(item?.discount_value) != 0 && <p class="pdp-old-price">${item?.actual_price || 0}</p>}
                                {parseInt(item?.discount_value) != 0 && <span class="pdp-discount mb-2">{item?.discount_value || 0}% OFF</span>}
                            </div>
                            <button className="pg-btn" data-sub-feature="add_to_cart" onClick={() => handleAddToCartProduct(item)}>Add to Cart</button>
                        </div>
                    ))}
            </div>
            <div className="footer-v1">
                <div className="footer-main">
                    <div className="f-col">
                        <img src="https://api.creativethoughts.ai/builderProjectLogo/Amazon-1755843243024.svg" className="f-logo" />
                        <p className="f-text">
                            Your trusted platform for products, services, and digital experiences.
                        </p>
                        <div className="f-social">
                            <a>🌐</a>
                            <a>🐦</a>
                            <a>📘</a>
                            <a>📸</a>
                        </div>
                    </div>
                    <div className="f-col">
                        <h4 className="f-title">Company</h4>
                        <a>About Us</a>
                        <a>Careers</a>
                        <a>Press</a>
                        <a>Blog</a>
                    </div>
                    <div className="f-col">
                        <h4 className="f-title">Support</h4>
                        <a>Help Center</a>
                        <a>Contact Us</a>
                        <a>Returns</a>
                        <a>Track Order</a>
                    </div>
                    <div className="f-col">
                        <h4 className="f-title">Legal</h4>
                        <a>Terms & Conditions</a>
                        <a>Privacy Policy</a>
                        <a>Cookie Policy</a>
                        <a>Shipping Policy</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2025 Your Company. All rights reserved.</p>
                </div>
            </div>
            {/* </div> */}
        </div>
    )
};

export default ProductListing;