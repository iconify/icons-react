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

.t497d604r {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M9 13.0025L14.9999 17L9 20.9975Z");
  stroke: none;
}

.w3_k3tbdd {
  stroke-opacity: 0.4;
  d: path("M5.7507 17.0672L5 16.874C3.2748 16.4299 2 14.8638 2 13C2 10.7909 3.7909 9 6 9C6 5.6863 8.6863 3 12 3C15.3137 3 18 5.6863 18 9C20.2091 9 22 10.7909 22 13C22 14.8638 20.7252 16.4299 19 16.874L18.2493 17.0672");
}

.zh_v__b0g {
  d: path("M9 13.0025L14.9999 17L9 20.9975Z");
}
</style><g class="gp_8x1bzb"><path class="w3_k3tbdd"/><path clip-rule="evenodd" class="t497d604r"/><path class="zh_v__b0g"/></g>`,
		"fallback": "keyline-icons:cloud-play-sharp-duotone",
	});
}

export default Component;
