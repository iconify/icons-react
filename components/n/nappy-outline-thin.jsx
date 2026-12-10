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
		"content": `<style>.a5wemabtu {
  d: path("M5 11.5v-3h4v3");
}

.g18ctfakn {
  d: path("M15 11.5v-3h4v3");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.j-rfgxbdg {
  d: path("M5 11.5h14l-7 7Z");
}
</style><g class="hntgybcog"><path class="j-rfgxbdg"/><path class="a5wemabtu"/><path class="g18ctfakn"/></g>`,
		"fallback": "iconmind:nappy-outline-thin",
	});
}

export default Component;
