import React, { useEffect, useState } from 'react';
import styles from "@/styles/BlogPost.module.css";
import fs from 'node:fs';

const slug = (props) => {
    function createMarkup(content) {
        return { __html: content }
    }
    const [blog, setBlog] = useState(props.myBlog);
    return (
        <div className={styles.container}>
            <main className={styles.main}>
                <h1>{blog && blog.title}</h1>
                <br /><br />
                {blog && <div dangerouslySetInnerHTML={createMarkup(blog.content)}></div>}
            </main>
        </div>
    )
};

export async function getStaticPaths() {
    let allB = await fs.promises.readdir(`blogdata`);
    allB = allB.map((item) => {
        return { params: { 'slug': item.split(".")[0]} }
    })
    return {
        paths: allB,
        fallback: true
    };
}

export async function getStaticProps(context) {
    const { slug } = context.params;
    let myBlog = await fs.promises.readFile(`blogdata/${slug}.json`, { encoding: 'utf8' });
    return {
        props: { 'myBlog': JSON.parse(myBlog) },
    }
}

export default slug;