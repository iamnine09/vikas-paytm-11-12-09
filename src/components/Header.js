import React, { useState } from 'react';
import { pipGetAccessToken } from '../Layout/pip';
import { useNavigate } from 'react-router';

const Header = ({ productCategory, searchFilter, setSearchFilter, category }) => {
    const token = pipGetAccessToken();
    const navigate = useNavigate();

    const [categoriesID, setCategoriesID] = useState(category ?? '');

    return (
        <main>
            <div className="header-v3">
                <div className="h3-top">
                    <div className="h3-logo" data-sub-feature="products_listing" onClick={() => navigate('/')}>
                        <img src="https://api.creativethoughts.ai/builderProjectLogo/Amazon-1755843243024.svg" />
                    </div>
                    <div className="h3-search">
                        <select
                            className="h3-category hide-m text-capitalize"
                            value={categoriesID}
                            onChange={(e) => {
                                setCategoriesID(e.target.value)
                                navigate("/filter", { state: { data: e.target.value } })
                            }}
                        >
                            <option vaue="">All</option>
                            {productCategory?.length != 0 &&
                                productCategory?.map((item) => (
                                    <option
                                        className='text-capitalize'
                                        value={item?.id || ""}
                                    >
                                        {item?.name || ""}
                                    </option>
                                ))
                            }
                        </select>
                        <input type="text" placeholder="Search products…" value={searchFilter} onChange={(e) => setSearchFilter(e.target.value)} />
                    </div>
                    {
                        token ?
                            <div className="dropdown h3-account hide-m">
                                <div className="dropdown-toggle" data-bs-toggle="dropdown">
                                    <span className="big">Account</span>
                                </div>
                                <ul className="dropdown-menu dropdown-menu-end shadow">
                                    <li><a className="dropdown-item" data-sub-feature="my_profile">Your Profile</a></li>
                                    <li><a className="dropdown-item" data-sub-feature="my_orders">Your Orders</a></li>
                                    <li><a className="dropdown-item" data-sub-feature="product_wishlist" >Wishlist</a></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><a className="dropdown-item text-danger" data-sub-feature="login_now">Sign in</a></li>
                                </ul>
                            </div>
                            :
                            <div>
                                <span className="big" onClick={() => navigate("/signup-email")}>Signup</span>{" "}/{" "}<span onClick={() => navigate("/login-now")}>Login</span>
                            </div>
                    }
                    <button className="btn btn-link text-white d-md-none order-4 order-md-0"
                        data-bs-toggle="offcanvas"
                        data-bs-target="#accountDrawer">
                        <i className="fa fa-user"></i>
                    </button>
                    {token &&
                        <div className="h3-cart order-3 order-md-0" data-sub-feature="add_to_cart" onClick={() => navigate('/cart')}>
                            🛒
                        </div>
                    }
                </div>
                <div className="h3-subnav">
                    <a className={categoriesID == "" && "active"} data-sub-feature="product_category_filter"
                        onClick={() => {
                            setCategoriesID('All')
                            navigate("/filter", { state: { data: "All" } })
                        }}
                    >All</a>
                    {productCategory?.length != 0 &&
                        productCategory?.map((item) => (
                            <a className={`${categoriesID == item?.id ? "active" : ""} text-capitalize`}
                                onClick={() => {
                                    setCategoriesID(item?.id)
                                    navigate("/filter", { state: { data: item?.id } })
                                }}
                            >{item?.name || ""}</a>
                        ))
                    }
                </div>
            </div>
            <div className="offcanvas offcanvas-end" tabindex="-1" id="accountDrawer">
                <div className="offcanvas-header">
                    <h5 className="offcanvas-title">Your Account</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
                </div>
                <div className="offcanvas-body">
                    <a className="d-block py-2 border-bottom" data-sub-feature="my_profile">Your Profile</a>
                    <a className="d-block py-2 border-bottom" data-sub-feature="my_orders">Orders</a>
                    <a className="d-block py-2 border-bottom" data-sub-feature="product_wishlist">Wishlist</a>
                    <a className="d-block py-2 border-bottom" data-sub-feature="add_to_cart">Cart</a>
                    <a className="d-block py-2 text-danger" data-sub-feature="login_now">Sign In</a>
                </div>
            </div>
        </main >
    )
};

export default Header;