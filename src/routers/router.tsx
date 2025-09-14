import { createBrowserRouter } from "react-router-dom";
import About from "../components/PTIT_CNTT3_IT104_session27_Bai1/About";
import Contact from "../components/PTIT_CNTT3_IT104_session27_Bai1/Contact";
import HomePage from "../layouts/HomePage";
import Home from "../components/PTIT_CNTT3_IT104_session27_Bai1/Home";
import ProductList from "../components/PTIT_CNTT3_IT104_session27_Bai2/ProductList";
import ProductDetail from "../components/PTIT_CNTT3_IT104_session27_Bai2/ProductDetail";
import TaskList from "../components/PTIT_CNTT3_IT104_session27_Bai3/TaskList";
import TaskDetail from "../components/PTIT_CNTT3_IT104_session27_Bai3/TaskDetail";
import BlogLayout from "../components/PTIT_CNTT3_IT104_session27_Bai5/BlogLayout";
import PostDetail from "../components/PTIT_CNTT3_IT104_session27_Bai5/PostDetail";
import Posts from "../components/PTIT_CNTT3_IT104_session27_Bai5/Posts";
import Product from "../components/PTIT_CNTT3_IT104_session27_Bai6/Product";
import Detail from "../components/PTIT_CNTT3_IT104_session27_Bai6/Detail";
export const routers = createBrowserRouter([
    {
        path: "/",
        element: <HomePage></HomePage>,
        children: [
            {
                path: "",
                element: <Home></Home>
            },
            {
               path: "about",
               element: <About></About>
            },
            {
               path: "contact",
               element: <Contact></Contact>
            }                
        ]
    },
    {
        path: "/products",
        element: <ProductList></ProductList>
    },
    {
        path: "/products/:id",
        element: <ProductDetail></ProductDetail>
    },
    {
        path: "/task",
        element: <TaskList></TaskList>
    },
    {
        path: "/task/:id",
        element: <TaskDetail></TaskDetail>
    },
    {
        path: "products",
        element: <ProductList></ProductList>
    },
    {
        path: "blog",
        element: <BlogLayout></BlogLayout>
    },
    {
        path: "posts",
        element: <PostDetail></PostDetail>
    },
    {
        path: "posts/:id",
        element: <Posts></Posts>
    },
    {
        path: "/home",
        element: <Home></Home>
    },
    {
        path: "product",
        element: <Product></Product>
    },
    {
        path: "detail",
        element: <Detail></Detail>
    }
])