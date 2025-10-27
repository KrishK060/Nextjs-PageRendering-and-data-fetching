import path from "path";
import { Fragment } from "react";
import  fs from "fs/promises";


export default function ProductDetailPage(props) {
  const { loadedProduct } = props;

  return (
    <Fragment>
      <h1>{loadedProduct.title}</h1>
      <p>{loadedProduct.title}</p>
    </Fragment>
  );
}

export async function getStaticProps(context) {
  const { params } = context;
  const productId = params.pid;

  const filePath = path.join(process.cwd(), "data", "dummy-backend.json");
  const jsonData = await fs.readFile(filePath);
  const data = JSON.parse(jsonData);

  const product = data.products.find((product) => product.id === productId);


  if(!product){
    return {
      notFound: true,
    };
  }

  
  return {
    props: {
      loadedProduct: product,
    },
  };
}
export async function getStaticPaths() {
    const filePath = path.join(process.cwd(), "data", "dummy-backend.json");
    const jsonData = await fs.readFile(filePath, "utf-8");
    const data = JSON.parse(jsonData);
  
    const paths = data.products.map((product) => ({
      params: { pid: product.id },
    }));
  
    return {
      paths,
      fallback: true ,
    };
  }
