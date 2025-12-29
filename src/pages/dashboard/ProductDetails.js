import axios from 'axios';
import './ProductDetails.css';
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { BASE_IMAGE_URL, BASE_URL } from '../../routes/BackendRoute';
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { API_REQUEST } from '../../Layout';
import { pipGetAccessToken } from '../../Layout/pip';
import Header from '../../components/Header';

const ProductDetails = () => {
    const navigate = useNavigate();
    const { state } = useLocation();
    const [isLoader, setIsLoader] = useState(false);
    const [productDetails, setProdctDetails] = useState({});
    const [relatedProductList, setRelatedProductList] = useState([]);
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [images, setImages] = useState([]);
    const [productCategory, setProductCategory] = useState([]);

    const getProductDeails = async () => {
        setIsLoader(true);
        try {
            const id = state?.data?.product_id ? state?.data?.product_id : state?.data?.id;
            console.log({ state: id })
            const response = await API_REQUEST({
                url: `users/ecommerce/products/get-product/${id}`,
                method: "GET",
                isErrorToast: true,
            });
            setIsLoader(false);
            let img = []
            response?.data?.images?.map((item) => (
                img?.push(item?.file_path)
            ))
            setImages(img || []);
            setProdctDetails(response?.data || []);
            getProductCategoryList();
            return response;
        } catch (error) {
            setIsLoader(false);
            console.log({ error });
        };
    };

    const getProductCategoryList = async () => {
        setIsLoader(true);
        try {
            const id = state?.data?.product_id ? state?.data?.product_id : state?.data?.id;
            console.log({ state })
            const response = await API_REQUEST({
                url: `users/ecommerce/products/search-by-category/${state?.data?.category_id}`,
                method: "GET",
                isErrorToast: true,
            });
            let productFilter = [];
            response?.data?.length != 0 &&
                response?.data?.map((item) => {
                    if (item?.id != state?.data?.id) {
                        productFilter?.push(item);
                    }
                })
            setRelatedProductList(productFilter || []);
            setIsLoader(false);
            return response;
        } catch (error) {
            setIsLoader(false);
            console.log({ error });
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

    useEffect(() => {
        setProdctDetails({});
        setRelatedProductList([]);
        setImages([]);
        window.scroll(0, 0);
        getProductDeails();
        handleGetProductCategoryList();
    }, [state]);

    const handleAddToCartProduct = async () => {
        const token = pipGetAccessToken();
        if (!token) {
            navigate("/login-now");
        } else {
            try {
                const data = {
                    product_id: productDetails?.id,
                    quantity: productDetails?.cart_quantity == 0 ? 1 : productDetails?.cart_quantity,
                };
                const response = await API_REQUEST({
                    method: "POST",
                    url: `users/ecommerce/carts/add-to-cart`,
                    data: data
                });
                if (response?.success) {
                    getProductDeails();
                };
            } catch (err) { };
        };
    };

    const handleIncreaseDecreseCount = (value) => {
        const token = pipGetAccessToken();
        if (!token) {
            navigate("/login-now");
        } else {
            if (value === "Dec") {
                return productDetails?.cart_quantity > 1 ? handleUpdateIncreaseDecreaseQuantity(productDetails, productDetails?.cart_quantity - 1) : 1;
            };
            if (value === "Inc") {
                return handleUpdateIncreaseDecreaseQuantity(productDetails, productDetails?.cart_quantity + 1);
            };
        }
    };

    const handleUpdateIncreaseDecreaseQuantity = async (item, quantity) => {
        try {
            console.log({ item })
            const data = {
                cart_id: item?.cart_id,
                quantity: quantity,
            };
            const response = await API_REQUEST({
                url: `users/ecommerce/carts/update-qty`,
                method: "PUT",
                data: data
            });
            if (response?.data?.success || response?.success) {
                getProductDeails();
            };
        } catch (error) { };
    };

    // if (isLoader) {
    //     return "Loader";
    // };
    return (
        <div>
            {/* <div class="content"> */}
            <Header
                productCategory={productCategory}
            />
            <div class="pdp-container">
                {images?.length != 0 &&
                    <div style={{ maxWidth: "420px" }}>
                        <Swiper
                            modules={[Thumbs, Navigation]}
                            thumbs={{
                                swiper:
                                    thumbsSwiper && !thumbsSwiper.destroyed
                                        ? thumbsSwiper
                                        : null,
                            }}
                            navigation
                            spaceBetween={10}
                            className="main-slider"
                        >
                            {images?.map((img, index) => (
                                <SwiperSlide key={index}>
                                    <img src={`${BASE_IMAGE_URL}${img}`} alt="" style={{ width: "100%", borderRadius: "12px" }} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <Swiper
                            modules={[Thumbs]}
                            onSwiper={setThumbsSwiper}
                            spaceBetween={10}
                            slidesPerView={5}
                            watchSlidesProgress
                            style={{ marginTop: "10px" }}
                        >
                            {images?.map((img, index) => (
                                <SwiperSlide key={index}>
                                    <img
                                        src={`${BASE_IMAGE_URL}${img}`}
                                        alt=""
                                        style={{
                                            width: "100%",
                                            cursor: "pointer",
                                            borderRadius: "8px",
                                            border: "2px solid #ddd",
                                        }}
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                }
                <div class="pdp-info">
                    <h2 class="pdp-title text-capitalize">{productDetails?.title || ""}</h2>
                    <p class="pdp-brand text-capitalize">Brand: {productDetails?.brand_name || ""}</p>
                    <div class="pdp-price-block">
                        <h3 class="pdp-price">${productDetails?.price || ""}</h3>
                        {parseInt(productDetails?.discount_value) != 0 && <p class="pdp-old-price">${productDetails?.actual_price || 0}</p>}
                        {parseInt(productDetails?.discount_value) != 0 && <span class="pdp-discount mb-2">{productDetails?.discount_value || 0}% OFF</span>}
                    </div>
                    <p class="pdp-brand">Stock: {productDetails?.stock || 0}</p>
                    <div class="pdp-section">
                        <p class="pdp-label">Quantity:</p>
                        <div class="pdp-qty">
                            <button class="pdp-qty-btn" onClick={() => handleIncreaseDecreseCount("Dec")}>-</button>
                            <input type="text" value={productDetails?.cart_quantity || 1} readOnly />
                            <button class="pdp-qty-btn" onClick={() => handleIncreaseDecreseCount("Inc")}>+</button>
                        </div>
                    </div>
                    <div class="pdp-buttons">
                        <button class="pdp-btn-primary" data-sub-feature="add_to_cart" onClick={handleAddToCartProduct}>Add to Cart</button>
                        <button class="pdp-btn-secondary" data-sub-feature="payment_page">Buy Now</button>
                    </div>
                </div>
            </div>
            <div class="pdp-description">
                <h3>Product Description</h3>
                <p>
                    {productDetails?.description || ""}
                </p>
            </div>
            {relatedProductList?.length > 0 && (
                <div className="related-products mt-0">
                    <h3>Related Products</h3>
                    <Swiper
                        modules={[Navigation]}
                        navigation
                        spaceBetween={16}
                        slidesPerView={4}
                        breakpoints={{
                            0: {
                                slidesPerView: 1.2,
                            },
                            480: {
                                slidesPerView: 2,
                            },
                            768: {
                                slidesPerView: 3,
                            },
                            1024: {
                                slidesPerView: 4,
                            },
                        }}
                        className="rp-grid-slider"
                    >
                        {relatedProductList?.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div
                                    className="rp-card ct_cursor_pointer"
                                    data-sub-feature="product_detail"
                                    onClick={() => navigate('/product-details', { state: { data: item } })}
                                >
                                    <img
                                        src={
                                            item?.images?.length > 0 &&
                                                item?.images[0]?.file_path
                                                ? `${BASE_IMAGE_URL}${item?.images[0]?.file_path}`
                                                : "https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=300"
                                        }
                                        alt={item?.title || "product"}
                                    />

                                    <p>{item?.title || ""}</p>
                                    <span>${item?.price || 0}</span>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            )}
            <div class="footer-v1 mb-0">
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
            {/* </div> */}
        </div>
    )
};

export default ProductDetails;