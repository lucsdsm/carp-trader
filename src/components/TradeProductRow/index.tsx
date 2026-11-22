import AppIcon from "../AppIcon";

import { products } from "../../data/products";

import type {
  MapId,
  TradeDirection,
} from "../../types/trade";

import { useTradeRating } from "./useTradeRating";

import "./styles.css";

interface TradeProductRowProps {
  mapId: MapId;
  pointId: string;
  productId: string;
  direction: TradeDirection;
  actionLabel: string;
  onHighlight: () => void;
  onHighlightClear: () => void;
  ratingMenuOpen: boolean;
  onRatingMenuToggle: (key: string | null) => void;
  ratingMenuKey: string;
}

export default function TradeProductRow({
  mapId,
  pointId,
  productId,
  direction,
  actionLabel,
  onHighlight,
  onHighlightClear,
  ratingMenuOpen,
  onRatingMenuToggle,
  ratingMenuKey,
}: TradeProductRowProps) {
  const product = Object.hasOwn(products, productId)
    ? products[productId]
    : undefined;

  const productName =
    product?.name ?? `Unknown product: ${productId}`;
  const isFromOtherMap = product?.mapId !== mapId;

  const { rating, error, changeRating } = useTradeRating({
    mapId,
    pointId,
    productId,
    direction,
  });

  const canRate = direction === "buys";

  return (
    <li className="trade-product-row">
      <div
        className="trade-product-row__content"
        data-rating={canRate ? rating ?? "unrated" : "unrated"}
        data-product-map={product?.mapId}
        data-from-other-map={isFromOtherMap}
        onPointerDown={(event) => event.stopPropagation()}
        onMouseDown={(event) => event.stopPropagation()}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="trade-product-row__product"
          aria-label={`${actionLabel}: ${productName}`}
          onMouseEnter={onHighlight}
          onMouseLeave={onHighlightClear}
          onFocus={onHighlight}
          onBlur={onHighlightClear}
          onClick={onHighlight}
        >
          <AppIcon name={product?.icon} />

          <span>{productName}</span>
        </button>

        {canRate && (
          <div className="trade-product-row__rating">
            <button
              type="button"
              className="trade-product-row__rating-button"
              aria-label={`Avaliar venda de ${productName} neste local`}
              aria-haspopup="menu"
              aria-expanded={ratingMenuOpen}
              onClick={() => {
                onRatingMenuToggle(
                  ratingMenuOpen ? null : ratingMenuKey,
                );
              }}
            >
              <span
                className="trade-product-row__rating-dot"
                data-rating={rating ?? "unrated"}
                aria-hidden="true"
              />
              <span>
                {rating === "good"
                  ? "Vale a pena"
                  : rating === "neutral"
                    ? "Depende"
                    : rating === "bad"
                      ? "Não vale"
                      : "Avaliar"}
              </span>
            </button>

            {ratingMenuOpen && (
              <div
                className="trade-product-row__rating-menu"
                role="menu"
                aria-label={`Avaliação de venda de ${productName}`}
              >
                {[
                  ["", "Sem avaliação", "unrated"],
                  ["good", "Vale a pena", "good"],
                  ["neutral", "Depende", "neutral"],
                  ["bad", "Não vale", "bad"],
                ].map(([value, label, valueRating]) => (
                  <button
                    key={value || "unrated"}
                    type="button"
                    role="menuitem"
                    className="trade-product-row__rating-option"
                    data-selected={rating === value || (!rating && value === "")}
                    onClick={() => {
                      changeRating(value);
                      onRatingMenuToggle(null);
                    }}
                  >
                    <span
                      className="trade-product-row__rating-dot"
                      data-rating={valueRating}
                      aria-hidden="true"
                    />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="trade-product-row__error" role="alert">
          {error}
        </p>
      )}
    </li>
  );
}
