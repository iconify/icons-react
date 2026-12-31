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
		"content": `<style>.aqoh-abmd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 21L12 12L3 12C2.4477 12 2 11.5523 2 11L2 5C2 3.3431 3.3431 2 5 2L18 2C18.5523 2 19 2.4477 19 3L19 6L21 6C21.5523 6 22 6.4477 22 7L22 21C22 21.5523 21.5523 22 21 22L13 22C12.4477 22 12 21.5523 12 21Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pnw_-8n0p {
  d: path("M2.7071 14.7071L9.2929 21.2929M9.2929 14.7071L2.7071 21.2929");
}

.s80h_hijy {
  fill: currentColor;
  d: path("M5 4C4.4477 4 4 4.4477 4 5C4 5.5523 4.4477 6 5 6L17 6L17 4ZM16 12L16 16L20 16L20 12Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="aqoh-abmd"/><path class="s80h_hijy"/><path class="pnw_-8n0p"/></g>`,
		"fallback": "keyline-icons:wallet-x-sharp-duotone",
	});
}

export default Component;
