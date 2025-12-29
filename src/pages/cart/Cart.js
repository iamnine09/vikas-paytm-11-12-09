import './cart.css';
import React, { useEffect, useState } from 'react';
import Header from '../../components/Header';
import { API_REQUEST } from '../../Layout';
import { useNavigate } from 'react-router';
import { BASE_IMAGE_URL } from '../../routes/BackendRoute';
import { pipGetAccessToken } from '../../Layout/pip';

const Cart = () => {
    const navigate = useNavigate();
    const [cartList, setCartList] = useState([]);
    const [isLoader, setIsLoader] = useState(false);
    const [productCategory, setProductCategory] = useState([]);

    const handleGetCartList = async () => {
        try {
            const response = await API_REQUEST({
                mehtod: "GET",
                url: 'users/ecommerce/carts/get-user-cart',
                isErrorToast: false,
                isSuccessToast: false
            });
            setCartList(response?.cart || []);
        } catch (err) {
            setCartList([]);
        };
    };

    const handleGetProductCategoryList = async () => {
        setIsLoader(true);
        try {
            const response = await API_REQUEST({
                mehtod: "GET",
                url: 'seller/ecommerce/products/get-all-categories',
                isErrorToast: false,
                isSuccessToast: false
            });
            setProductCategory(response?.categories || []);
            setIsLoader(false);
        } catch (err) {
            setIsLoader(false);
        };
    };

    useEffect(() => {
        const token = pipGetAccessToken();
        if (!token) {
            navigate("/login-now");
        } else {
            handleGetCartList();
            handleGetProductCategoryList();
        }
    }, []);

    const handleIncreaseDecreseCount = (item, value) => {
        if (value === "Dec") {
            return item?.quantity > 1 ? handleUpdateIncreaseDecreaseQuantity(item, item?.quantity - 1) : handleRemoveCartProduct(item);
        };
        if (value === "Inc") {
            return handleUpdateIncreaseDecreaseQuantity(item, item?.quantity + 1);
        };
    };

    const handleRemoveCartProduct = async (item) => {
        try {
            const response = await API_REQUEST({
                url: `users/ecommerce/carts/remove-cart-item/${item?.cart_id}`,
                method: "DELETE"
            });
            if (response?.success) {
                handleGetCartList();
            };
        } catch (err) { };
    };

    const handleUpdateIncreaseDecreaseQuantity = async (item, quantity) => {
        try {
            const data = {
                cart_id: item?.cart_id,
                quantity: quantity
            };
            const response = await API_REQUEST({
                url: `users/ecommerce/carts/update-qty`,
                method: "PUT",
                data: data
            });
            if (response?.success) {
                handleGetCartList();
            };
        } catch (error) { };
    };

    return (
        <div>
            <Header
                productCategory={productCategory}
            />
            <div className="cart-v2">
                <h2 className="cart-title">Your Cart</h2>
                <div className="cart-wrapper">
                    <div className="cart-items">
                        {cartList?.length != 0 &&
                            cartList?.map((item) => (
                                <div className="cart-item">
                                    <img onClick={() => navigate('/product-details', { state: { data: item } })} src={item?.product?.image
                                        ?.path ? `${BASE_IMAGE_URL}${item?.product?.image
                                            ?.path}` : "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=300"} className="item-img ct_cursor_pointer" />
                                    <div className="item-info">
                                        <p className="pg-cat">{item?.product?.brand_name || ""}</p>
                                        <h3 className="pg-name">{item?.product?.title || ""}</h3>
                                        <div className="item-price-row">
                                            <span className="item-price">${item?.product?.price || 0}</span>
                                            <span className="item-old-price">${item?.product?.actual_price || 0}</span>
                                        </div>
                                        <div className="qty-row">
                                            <button className="qty-btn" onClick={() => handleIncreaseDecreseCount(item, 'Dec')}>−</button>
                                            <span className="qty-value">{item?.quantity || 0}</span>
                                            <button className="qty-btn" onClick={() => handleIncreaseDecreseCount(item, "Inc")}>+</button>
                                        </div>
                                    </div>
                                    <div className="item-remove" onClick={() => handleRemoveCartProduct(item)}>✖</div>
                                </div>
                            ))}
                    </div>
                    <div className="cart-summary">
                        <h3>Order Summary</h3>
                        <div className="sum-row">
                            <span>Subtotal</span>
                            <span>$1660</span>
                        </div>
                        {/* <div className="sum-row">
                            <span>Discount</span>
                            <span>- $120</span>
                        </div>
                        <div className="sum-row">
                            <span>Delivery</span>
                            <span>$20</span>
                        </div> */}
                        <div className="sum-total">
                            <span>Total</span>
                            <span>$1560</span>
                        </div>
                        <button className="checkout-btn" data-sub-feature="checkout_page">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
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
        </div>
    )
}

export default Cart;