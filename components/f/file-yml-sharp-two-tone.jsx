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
		"content": `<style>.cqtvjc9vb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ir-rsymwr {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.645 15.0646L3.8314 18.75L6.0178 15.0646M3.8314 18.75L3.8314 23M9.4072 23L9.4072 15.25L12.0027 19.59L14.5983 15.25L14.5983 23M18.0971 14.5L18.0971 22.25L23 22.25");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path class="zn02t1n3o"/><path class="ir-rsymwr"/></g>`,
		"fallback": "keyline-icons:file-yml-sharp-two-tone",
	});
}

export default Component;
