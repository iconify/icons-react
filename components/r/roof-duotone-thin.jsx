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
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.l01wrb87q {
  d: path("M7 10.5h10");
}

.lomzz5abh {
  d: path("m2 15.5 10 -10 10 10Z");
}

.tvaotkb1h {
  fill: currentColor;
  d: path("m2 15.5 10 -10 10 10Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}

.xtpdjx99u {
  d: path("M12 10.5v5");
}
</style><g class="hntgybcog"><path class="tvaotkb1h"/><path class="lomzz5abh"/><path class="l01wrb87q"/><path class="xtpdjx99u"/></g>`,
		"fallback": "iconmind:roof-duotone-thin",
	});
}

export default Component;
