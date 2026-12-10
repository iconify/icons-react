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

.jmoke0bpz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.3857 3.207C12.7469 2.926 13.253 2.926 13.6142 3.207L14 3.5068L14 11L22 11L22 22C21.9999 22.5522 21.5522 23 21 23L5 23C4.4478 23 4.0001 22.5522 4 22L4 12.2666L3.2285 12.8672L2 11.2891Z");
  stroke: none;
}

.k6yv4ybxk {
  d: path("M2.6141 12.0785L3 11.7782L13 3.9963L13.3859 4.2966M5 10.2218L5 22L21 22L21 12L21 11M10 22L10 19C10 17.3431 11.3431 16 13 16C14.6569 16 16 17.3431 16 19L16 22M19 1L19 5");
}

.pln_cgbsy {
  fill: currentColor;
  d: path("M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="jmoke0bpz"/><path class="k6yv4ybxk"/><path class="pln_cgbsy"/></g>`,
		"fallback": "keyline-icons:house-alert-sharp-two-tone",
	});
}

export default Component;
