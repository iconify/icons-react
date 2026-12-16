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
		"content": `<style>.cydqlzbrs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M16.4246 16.4246L14.9701 22.2425C14.8589 22.6877 14.4589 23 14 23L9 23C8.4957 23 8.0703 22.6245 8.0077 22.124L7.1172 15L2 15C1.4477 15 1 14.5523 1 14C1 13.8801 1.0216 13.7612 1.0637 13.6489L4.496 4.496L16.4246 16.4246ZM5.4934 1.8365L5.5637 1.6489C5.71 1.2586 6.0832 1 6.5 1L22 1C22.5523 1 23 1.4477 23 2L23 14C23 14.5523 22.5523 15 22 15L18.6569 15L5.4934 1.8365Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x73xfb4tb {
  d: path("M15.6 15.6L14 22L9 22L8 14L2 14L5.2727 5.2727M1.7071 1.7071L22.2929 22.2929");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="cydqlzbrs"/><path class="x73xfb4tb"/></g>`,
		"fallback": "keyline-icons:thumbs-down-off-sharp-two-tone",
	});
}

export default Component;
