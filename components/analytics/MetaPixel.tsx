"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const META_PIXEL_ID = "2227447811221012";

// Management has approved this homepage-only PageView integration.
const META_PIXEL_ACTIVATION_ENABLED = true;

type MetaPixelQueueFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: (...args: unknown[]) => void;
  disablePushState?: boolean;
  loaded?: boolean;
  version?: string;
};

type MetaPixelWindow = Window & {
  fbq?: MetaPixelQueueFunction;
  _fbq?: MetaPixelQueueFunction;
  __bellevieMetaPixelInitialized?: boolean;
};

function hasUnsafeUrlContext() {
  if (window.location.search || window.location.hash) {
    return true;
  }

  if (!document.referrer) {
    return false;
  }

  try {
    const referrer = new URL(document.referrer);
    return Boolean(
      referrer.search ||
      referrer.hash ||
      referrer.pathname !== "/",
    );
  } catch {
    return true;
  }
}

export default function MetaPixel() {
  const pathname = usePathname();
  const previousPathname = useRef<string | null>(null);

  useEffect(() => {
    const enteredHomepage = pathname === "/" && previousPathname.current !== "/";
    previousPathname.current = pathname;

    if (!META_PIXEL_ACTIVATION_ENABLED || !enteredHomepage || hasUnsafeUrlContext()) {
      return;
    }

    const pixelWindow = window as MetaPixelWindow;
    let fbq = pixelWindow.fbq;

    if (!fbq) {
      fbq = function (...args: unknown[]) {
        if (fbq?.callMethod) {
          fbq.callMethod.call(fbq, ...args);
        } else {
          fbq?.queue.push(args);
        }
      } as MetaPixelQueueFunction;

      fbq.push = fbq;
      fbq.queue = [];
      fbq.loaded = true;
      fbq.version = "2.0";
      pixelWindow.fbq = fbq;
      pixelWindow._fbq = fbq;
    }

    if (!pixelWindow.__bellevieMetaPixelInitialized) {
      fbq("set", "autoConfig", false, META_PIXEL_ID);
      fbq.disablePushState = true;
      fbq("init", META_PIXEL_ID);
      pixelWindow.__bellevieMetaPixelInitialized = true;

      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";

      const firstScript = document.getElementsByTagName("script")[0];
      firstScript?.parentNode?.insertBefore(script, firstScript);
    }

    // PageView is sent only on an eligible entry to the homepage; no URL or form data is passed.
    fbq("track", "PageView");
  }, [pathname]);

  return null;
}
