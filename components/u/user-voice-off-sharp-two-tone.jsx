import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dyfb_1pdc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.5018 16.5018C16.822 17.2859 17 18.1306 17 19L17 21C17 21.5523 16.5523 22 16 22L2 22C1.4477 22 1 21.5523 1 21L1 19C1 15.2721 4.2721 12 8 12L10 12C10.8694 12 11.7141 12.178 12.4982 12.4982ZM6.9063 2.6636C7.5307 2.2488 8.2562 2 9 2C11.0711 2 13 3.9289 13 6C13 6.7438 12.7512 7.4693 12.3364 8.0937Z");
  stroke: none;
}

.epl-kth8x {
  d: path("M8 13L10 13C13.3137 13 16 15.6863 16 19L16 21L2 21L2 19C2 15.6863 4.6863 13 8 13ZM1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q27_veb3e {
  stroke-opacity: 0.4;
  d: path("M17.2496 2.3333L17.4853 3C17.8259 3.9635 18 4.978 18 6C18 7.022 17.8259 8.0365 17.4853 9L17.2496 9.6667M21.4667 2.2308L21.6491 3C21.8822 3.983 22 4.9898 22 6C22 8.282 21.3993 10.5238 20.2583 12.5L19.9697 13");
}
</style><g class="gp_8x1bzb"><path class="dyfb_1pdc"/><path class="epl-kth8x"/><path class="q27_veb3e"/></g>`,
		"fallback": "keyline-icons:user-voice-off-sharp-two-tone",
	});
}

export default Component;
