import AppIcon from "../AppIcon";
import { useState } from "react";

import TradeProductRow from "../TradeProductRow";

import type {
  MapId,
  TradeDirection,
  TradeHighlight,
  TradePoint,
} from "../../types/trade";

import "./styles.css";

interface TradePointPopupProps {
  point: TradePoint;
  onHighlightChange: (highlight: TradeHighlight) => void;
  onHighlightClear: () => void;
  onClose?: () => void;
}

interface ProductListProps {
  title: string;
  description: string;
  productIds: string[];
  mapId: MapId;
  sourcePointId: string;
  direction: TradeDirection;
  targetDirection: TradeHighlight["targetDirection"];
  onHighlightChange: (highlight: TradeHighlight) => void;
  onHighlightClear: () => void;
  openRatingKey: string | null;
  onRatingMenuToggle: (key: string | null) => void;
}

function ProductList({
  title,
  description,
  productIds,
  mapId,
  sourcePointId,
  direction,
  targetDirection,
  onHighlightChange,
  onHighlightClear,
  openRatingKey,
  onRatingMenuToggle,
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
          {/* Empty for now. */}
        </p>
      ) : (
        <ul className="trade-point-popup__products">
            {productIds.map((productId) => (
              <TradeProductRow
                key={JSON.stringify([
                  mapId,
                  sourcePointId,
                  direction,
                  productId,
                ])}
                mapId={mapId}
                pointId={sourcePointId}
                productId={productId}
                direction={direction}
                actionLabel={
                  targetDirection === "sells"
                    ? "Highlight sellers"
                    : "Highlight buyers"
                }
                onHighlight={() => {
                  onHighlightChange({
                    productId,
                    sourcePointId,
                    targetDirection,
                  });
                }}
                onHighlightClear={onHighlightClear}
                ratingMenuKey={`${sourcePointId}:${direction}:${productId}`}
                ratingMenuOpen={
                  openRatingKey ===
                  `${sourcePointId}:${direction}:${productId}`
                }
                onRatingMenuToggle={onRatingMenuToggle}
              />
            ))}
          </ul>
      )}
    </section>
  );
}

export default function TradePointPopup({
  point,
  onHighlightChange,
  onHighlightClear,
  onClose,
}: TradePointPopupProps) {
  const [openRatingKey, setOpenRatingKey] = useState<string | null>(
    null,
  );

  return (
    <article className="trade-point-popup__body">
      <header className="trade-point-popup__header">
        <div className="trade-point-popup__heading">
          <AppIcon name={point.icon} size={22} />

          <h3 className="trade-point-popup__title">
            {point.name}
          </h3>
        </div>
        {onClose && (
          <button
            type="button"
            className="trade-point-popup__close"
            aria-label={`Close trade details for ${point.name}`}
            onClick={onClose}
          >
            ×
          </button>
        )}
      </header>

      <div className="trade-point-popup__trade">
        <ProductList
          title="Buy"
          description="from you"
          productIds={point.buys}
          mapId={point.mapId}
          sourcePointId={point.id}
          direction="buys"
          targetDirection="sells"
          onHighlightChange={onHighlightChange}
          onHighlightClear={onHighlightClear}
          openRatingKey={openRatingKey}
          onRatingMenuToggle={setOpenRatingKey}
        />

        <ProductList
          title="Sell"
          description="to you"
          productIds={point.sells}
          mapId={point.mapId}
          sourcePointId={point.id}
          direction="sells"
          targetDirection="buys"
          onHighlightChange={onHighlightChange}
          onHighlightClear={onHighlightClear}
          openRatingKey={openRatingKey}
          onRatingMenuToggle={setOpenRatingKey}
        />
      </div>
    </article>
  );
}
