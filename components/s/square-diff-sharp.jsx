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
		"content": `<style>.a40_eqb9a {
  d: path("M3 3L21 3L21 21L3 21Z");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pasgmvbqd {
  d: path("M12 6L12 14M8 10L16 10M8 17L16 17");
}
</style><g class="gp_8x1bzb"><path class="a40_eqb9a"/><path class="pasgmvbqd"/></g>`,
		"fallback": "keyline-icons:square-diff-sharp",
	});
}

export default Component;
