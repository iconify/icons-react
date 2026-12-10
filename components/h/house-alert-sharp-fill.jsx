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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.mt8fgcbbq {
  d: path("M19 1L19 5");
}

.nyz400iow {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12.3857 3.207C12.7469 2.926 13.253 2.926 13.6142 3.207L14 3.5068L14 11L22 11L22 22C21.9998 22.5521 21.5521 23 21 23L17 23L17 19C17 16.7909 15.2091 15 13 15C10.7909 15 9 16.7909 9 19L9 23L5 23C4.4478 23 4.0002 22.5521 4 22L4 12.2666L3.2285 12.8672L2 11.2891Z");
  stroke: none;
}

.pln_cgbsy {
  fill: currentColor;
  d: path("M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="nyz400iow"/><path class="mt8fgcbbq"/><path class="pln_cgbsy"/></g>`,
		"fallback": "keyline-icons:house-alert-sharp-fill",
	});
}

export default Component;
