import { useEffect, useState } from "react";
import type { LatLngBoundsExpression } from "leaflet";

type MapImageState =
  | {
      status: "loading";
      imageUrl: string;
    }
  | {
      status: "success";
      imageUrl: string;
      width: number;
      height: number;
      bounds: LatLngBoundsExpression;
    }
  | {
      status: "error";
      imageUrl: string;
    };

export function useMapImage(imageUrl: string): MapImageState {
  const [state, setState] = useState<MapImageState>({
    status: "loading",
    imageUrl,
  });

  useEffect(() => {
    let active = true;

    const image = new Image();

    image.onload = () => {
      if (!active) return;

      setState({
        status: "success",
        imageUrl,
        width: image.naturalWidth,
        height: image.naturalHeight,
        bounds: [
          [0, 0],
          [image.naturalHeight, image.naturalWidth],
        ],
      });
    };

    image.onerror = () => {
      if (!active) return;

      setState({
        status: "error",
        imageUrl,
      });
    };

    image.src = imageUrl;

    return () => {
      active = false;
      image.onload = null;
      image.onerror = null;
    };
  }, [imageUrl]);

  // Evita exibir os dados da imagem anterior durante uma troca.
  if (state.imageUrl !== imageUrl) {
    return {
      status: "loading",
      imageUrl,
    };
  }

  return state;
} 