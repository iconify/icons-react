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

.ovdux4bbx {
  d: path("M16.6256 15.5C16.6256 18.5377 14.1632 21 11.1256 21C8.0879 21 5.6256 18.5377 5.6256 15.5C5.6256 12.4624 8.0879 10 11.1256 10C14.1632 10 16.6256 12.4624 16.6256 15.5ZM5.9979 13.5108L4.5236 14.0709L2.5182 8.0987L17.2651 4.3907L20.1731 3L22 8.2165L18.7063 8.6831L13.6392 10.608M6.3914 18.2996L1.5015 21.1342");
}

.z4k2ixfwb {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12.6256 15.5C12.6256 16.3285 11.954 17 11.1256 17C10.2971 17 9.6256 16.3285 9.6256 15.5C9.6256 14.6716 10.2971 14 11.1256 14C11.954 14 12.6256 14.6716 12.6256 15.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ovdux4bbx"/><path clip-rule="evenodd" class="z4k2ixfwb"/></g>`,
		"fallback": "keyline-icons:cannon-sharp",
	});
}

export default Component;
