import React, { useEffect, useState } from 'react';
import styles from "@/styles/Blog.module.css";
import Link from 'next/link';
import fs from 'node:fs';
import InfiniteScroll from 'react-infinite-scroll-component';

const Blog = (props) => {
    const [blogs, setBlogs] = useState(props.allBlogs);
    const [count, setCount] = useState(5);
    const fetchMore = async () => {
        let d = await fetch(`http://localhost:3000/api/getallblogs/?count=${count + 5}`)
        setCount(count + 5)
        let data = await d.json()
        setBlogs(data)
    };
    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <InfiniteScroll
                    dataLength={blogs.length}
                    next={fetchMore}
                    hasMore={props.allCount !== blogs.length}
                    loader={<p>Loading...</p>}
                    endMessage={<p style={{ textAlign: 'center', margin: "20px" }}>All items loaded.</p>}
                >
                    {blogs.map((blog_item) => {
                        return (
                            <div key={blog_item.slug} className={styles.blogItem}>
                                <Link href={`blogpost/${blog_item.slug}`}>
                                    <h2>{blog_item.title}</h2>
                                </Link>
                                <br />
                                <p>{blog_item.metadesc.substr(0, 200)}...</p>
                                <Link href={`blogpost/${blog_item.slug}`}>
                                    <button className={styles.btn}>Read More</button>
                                </Link>
                            </div>
                        )
                    })}
                </InfiniteScroll>
            </main>
        </div>
    )
};

export async function getStaticProps(context) {
    let data = await fs.promises.readdir("blogdata");
    let allCount = data.length;
    let myBlog;
    let allBlogs = [];
    for (let index = 0; index < 5; index++) {
        const element = data[index];
        myBlog = await fs.promises.readFile(`blogdata/${element}`, 'utf-8');
        allBlogs.push(JSON.parse(myBlog));
    }
    return {
        props: { allBlogs, allCount },
    }
}

export default Blog;