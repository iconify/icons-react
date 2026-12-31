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

.bz3oipb_r {
  stroke-opacity: 0.4;
  d: path("M10 10L2 10L2 21");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.yp6qt8ype {
  stroke-opacity: 0.4;
  d: path("M15.7071 3.7071L22 10L17.8284 14.1716M22 10L14.6569 10");
}
</style><g class="gp_8x1bzb"><path class="bz3oipb_r"/><path class="ahhqo1b4s"/><path class="yp6qt8ype"/></g>`,
		"fallback": "keyline-icons:forward-off-sharp-two-tone",
	});
}

export default Component;
