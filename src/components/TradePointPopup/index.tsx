import AppIcon from "../AppIcon";

import { products } from "../../data/products";

import type { TradePoint } from "../../types/trade";

import "./styles.css";

interface TradePointPopupProps {
  point: TradePoint;
}

interface ProductListProps {
  title: string;
  description: string;
  productIds: string[];
}

function ProductList({
  title,
  description,
  productIds,
}: ProductListProps) {
  return (
    <section className="trade-point-popup__section">
      <header className="trade-point-popup__section-header">
        <h4 className="trade-point-popup__section-title">
          {title}
        </h4>

        <span className="trade-point-popup__section-description">
          {description}
        </span>
      </header>

      {productIds.length === 0 ? (
        <p className="trade-point-popup__empty">
          Empty for now.
        </p>
      ) : (
        <ul className="trade-point-popup__products">
          {productIds.map((productId) => {
            const product = Object.hasOwn(products, productId)
              ? products[productId]
              : undefined;

            return (
              <li
                key={productId}
                className="trade-point-popup__product"
              >
                <AppIcon name={product?.icon} />

                <span>
                  {product?.name ?? `Produto não cadastrado: ${productId}`}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default function TradePointPopup({
  point,
}: TradePointPopupProps) {
  return (
    <article className="trade-point-popup__body">
      <header className="trade-point-popup__header">
        <div className="trade-point-popup__heading">
          <AppIcon name={point.icon} size={22} />

          <h3 className="trade-point-popup__title">
            {point.name}
          </h3>
        </div>
      </header>

      <div className="trade-point-popup__trade">
        <ProductList
          title="Buy"
          description="from you"
          productIds={point.buys}
        />

        <ProductList
          title="Sell"
          description="to you"
          productIds={point.sells}
        />
      </div>
    </article>
  );
}