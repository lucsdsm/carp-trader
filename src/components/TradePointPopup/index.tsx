import AppIcon from "../AppIcon";

import { products } from "../../data/products";

import type {
  TradeHighlight,
  TradePoint,
} from "../../types/trade";

import "./styles.css";

interface TradePointPopupProps {
  point: TradePoint;
  onHighlightChange: (highlight: TradeHighlight) => void;
  onHighlightClear: () => void;
}

interface ProductListProps {
  title: string;
  description: string;
  productIds: string[];
  sourcePointId: string;
  targetDirection: TradeHighlight["targetDirection"];
  onHighlightChange: (highlight: TradeHighlight) => void;
  onHighlightClear: () => void;
}

function ProductList({
  title,
  description,
  productIds,
  sourcePointId,
  targetDirection,
  onHighlightChange,
  onHighlightClear,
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

            const productName =
              product?.name ?? `Unknown product: ${productId}`;

            const actionLabel =
              targetDirection === "sells"
                ? "Highlight sellers"
                : "Highlight buyers";

            function highlightProduct() {
              onHighlightChange({
                productId,
                sourcePointId,
                targetDirection,
              });
            }

            return (
              <li key={productId}>
                <button
                  type="button"
                  className="trade-point-popup__product"
                  aria-label={`${actionLabel}: ${productName}`}
                  onMouseEnter={highlightProduct}
                  onMouseLeave={onHighlightClear}
                  onFocus={highlightProduct}
                  onBlur={onHighlightClear}
                  onClick={highlightProduct}
                >
                  <AppIcon name={product?.icon} />

                  <span>{productName}</span>
                </button>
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
  onHighlightChange,
  onHighlightClear,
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
          sourcePointId={point.id}
          targetDirection="sells"
          onHighlightChange={onHighlightChange}
          onHighlightClear={onHighlightClear}
        />

        <ProductList
          title="Sell"
          description="to you"
          productIds={point.sells}
          sourcePointId={point.id}
          targetDirection="buys"
          onHighlightChange={onHighlightChange}
          onHighlightClear={onHighlightClear}
        />
      </div>
    </article>
  );
}