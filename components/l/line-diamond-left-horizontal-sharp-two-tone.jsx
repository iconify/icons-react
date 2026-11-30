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
		"content": `<style>.dmvhrnz_j {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.2071 8.7929L12.7071 11.2929C12.8946 11.4804 13 11.7348 13 12C13 12.2652 12.8946 12.5196 12.7071 12.7071L7.7071 17.7071C7.5196 17.8946 7.2652 18 7 18C6.7348 18 6.4804 17.8946 6.2929 17.7071L1.2929 12.7071C1.1054 12.5196 1 12.2652 1 12C1 11.7348 1.1054 11.4804 1.2929 11.2929L6.2929 6.2929C6.4804 6.1054 6.7348 6 7 6C7.2652 6 7.5196 6.1054 7.7071 6.2929Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.up3nilbcw {
  d: path("M7 7L12 12L7 17L2 12ZM12 12L23 12");
}
</style><g class="gp_8x1bzb"><path class="dmvhrnz_j"/><path class="up3nilbcw"/></g>`,
		"fallback": "keyline-icons:line-diamond-left-horizontal-sharp-two-tone",
	});
}

export default Component;
