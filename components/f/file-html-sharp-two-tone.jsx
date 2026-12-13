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

.jjulqpb-k {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M7.5029 15.141L4.75 18.8469L7.5029 22.5528M16.4971 15.141L19.25 18.8469L16.4971 22.5528M10.9661 22.4654L13.0339 15.2284");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path class="zn02t1n3o"/><path class="jjulqpb-k"/></g>`,
		"fallback": "keyline-icons:file-html-sharp-two-tone",
	});
}

export default Component;
