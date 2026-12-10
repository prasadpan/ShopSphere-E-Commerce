
import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/productService";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";
import { ToastContext } from "../context/ToastContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { showToast } = useContext(ToastContext);

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await getProductById(id);
        setProduct(res.data.product);
        setRelatedProducts(res.data.relatedProducts || []);
        setQuantity(1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        console.error("Failed to load product:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-12 text-center text-slate-500">
        Loading product...
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-12 text-center text-slate-600">
        Product not found.
      </main>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate("/cart");
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl">

        {/* Product Details */}
        <div className="grid grid-cols-1 gap-8 rounded-3xl bg-white p-5 shadow-sm sm:p-6 md:grid-cols-2 md:gap-12 md:p-10">

          {/* Product Image */}
          <div className="flex h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-slate-50 p-4 sm:h-[360px] sm:p-6 md:h-[440px]">
            <img
              src={product.image || "/images/default-product.svg"}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.src = "/images/default-product.svg";
              }}
              className="max-h-full max-w-full rounded-xl object-contain"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              {product.category}
              {product.subCategory ? ` • ${product.subCategory}` : ""}
            </p>

            <h1 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-3">
              <span className="text-amber-500">★★★★★</span>
              <span className="text-sm text-slate-500">
                Customer Reviews
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-bold text-slate-900">
              ₹{product.price?.toLocaleString("en-IN")}
            </h2>

            <p className="mt-6 leading-7 text-slate-600">
              {product.description || "No description provided for this product."}
            </p>

            {/* Stock Status */}
            <p className={`mt-6 text-sm font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-500"}`}>
              {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
            </p>

            {/* Quantity */}
            <div className="mt-6">
              <p className="mb-3 font-semibold text-slate-800">
                Quantity
              </p>

              <div className="flex w-fit items-center rounded-lg border border-slate-300">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="px-5 py-3 text-lg hover:bg-slate-100"
                >
                  -
                </button>

                <span className="px-5 font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="px-5 py-3 text-lg hover:bg-slate-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700 disabled:opacity-50"
              >
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="rounded-xl border border-slate-300 px-8 py-4 font-bold text-slate-800 transition hover:bg-slate-100 disabled:opacity-50"
              >
                Buy Now
              </button>
            </div>

          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Related Products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              More products from {product.category}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </section>
        )}

      </div>
    </main>
  );
}

export default ProductDetails;
