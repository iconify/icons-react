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

.i87upqbfg {
  d: path("M10 13L10 11C10 9.8954 10.8954 9 12 9C13.1046 9 14 9.8954 14 11L14 13");
}

.pk5--ccvg {
  fill: currentColor;
  d: path("M7.5 12L16.5 12L16.5 18L7.5 18Z");
  stroke: none;
}

.qqmw-mbrm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.3857 2.20711C11.7469 1.92603 12.253 1.92603 12.6142 2.20711L23 10.2891L21.7714 11.8673L21 11.2667V21.0001C20.9999 21.5523 20.5522 22.0001 20 22.0001H3.99996C3.44776 22.0001 3.00007 21.5523 2.99996 21.0001V11.2667L2.22848 11.8673L0.999962 10.2891L11.3857 2.20711Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="qqmw-mbrm"/><path class="pk5--ccvg"/><path class="i87upqbfg"/></g>`,
		"fallback": "keyline-icons:house-lock-sharp-duotone",
	});
}

export default Component;
