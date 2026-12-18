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

.revt8ob3f {
  d: path("M1.6141 11.0785L2 10.7782L12 2.9963L22 10.7782L22.3859 11.0785M4 9.2218L4 21L20 21L20 9.2218M8.5 13L15.5 13L15.5 17L8.5 17ZM10 13L10 11C10 9.8954 10.8954 9 12 9C13.1046 9 14 9.8954 14 11L14 13");
}
</style><g class="gp_8x1bzb"><path class="qqmw-mbrm"/><path class="pk5--ccvg"/><path class="revt8ob3f"/></g>`,
		"fallback": "keyline-icons:house-lock-sharp-two-tone",
	});
}

export default Component;
