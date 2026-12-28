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
		"content": `<style>.bhgwrf9yj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.5699 1.0972C11.7043 1.0332 11.8512 1 12 1C12.1488 1 12.2957 1.0332 12.4301 1.0972L19.9301 4.6702C20.2782 4.8361 20.5 5.1874 20.5 5.573L20.5 13.893C20.5 14.2786 20.2782 14.6299 19.9301 14.7958L12.4301 18.3688C12.2957 18.4328 12.1488 18.466 12 18.466C11.8512 18.466 11.7043 18.4328 11.5699 18.3688L4.0699 14.7958C3.7218 14.6299 3.5 14.2786 3.5 13.893L3.5 5.573C3.5 5.1874 3.7218 4.8361 4.0699 4.6702Z");
  stroke: none;
}

.caf9ut5jp {
  fill: currentColor;
  d: path("M3.5 6.191L3.5 5.573C3.5 5.1874 3.7218 4.8361 4.0699 4.6702L11.5699 1.0972C11.7043 1.0332 11.8512 1 12 1C12.1488 1 12.2957 1.0332 12.4301 1.0972L19.9301 4.6702C20.2782 4.8361 20.5 5.1874 20.5 5.573L20.5 6.191L12.4472 10.2174C12.3084 10.2869 12.1552 10.323 12 10.323C11.8448 10.323 11.6916 10.2869 11.5528 10.2174Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zd4bwbb9r {
  d: path("M1.4301 16.9645L12 22L22.5699 16.9645");
}
</style><g class="gp_8x1bzb"><path class="bhgwrf9yj"/><path class="caf9ut5jp"/><path class="zd4bwbb9r"/></g>`,
		"fallback": "keyline-icons:box-stage-sharp-duotone",
	});
}

export default Component;
