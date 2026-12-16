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
		"content": `<style>.ahhqo1b4s {
  d: path("M1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pimutqi-q {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.7071 21.7071C21.5196 21.8946 21.2652 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.7348 2.1054 2.4804 2.2929 2.2929L8.241 8.241L7.241 8.241L7.241 16.6987C7.241 17.251 7.6887 17.6987 8.241 17.6987C8.4284 17.6987 8.6121 17.646 8.771 17.5467L13.9758 14.2938L13.4458 13.4458ZM9.241 9.241L9.241 14.8945L12.7201 12.7201ZM5.6569 2L21 2C21.5523 2 22 2.4477 22 3L22 18.3431Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="pimutqi-q"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:square-play-off-sharp-duotone",
	});
}

export default Component;
