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
		"content": `<style>.erdrku2_o {
  d: path("M18.2002 17.2L22.0002 21");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.jku_0kb9c {
  d: path("M22.0002 17.2L18.2002 21");
}

.z3sw35bum {
  d: path("M21.7358 14.0611C21.6555 13.8783 21.5508 13.7224 21.4142 13.5858C20.8284 13 19.8856 13 18 13H6C4.1144 13 3.1716 13 2.5858 13.5858C2 14.1716 2 15.1144 2 17C2 18.8856 2 19.8284 2.5858 20.4142C3.1716 21 4.1144 21 6 21H15.05M11 6H18M6 6H8M11 17H15.0564M6 17H8M6 10H18C19.8856 10 20.8284 10 21.4142 9.4142C22 8.8284 22 7.8856 22 6C22 4.1144 22 3.1716 21.4142 2.5858C20.8284 2 19.8856 2 18 2H6C4.1144 2 3.1716 2 2.5858 2.5858C2 3.1716 2 4.1144 2 6C2 7.8856 2 8.8284 2.5858 9.4142C3.1716 10 4.1144 10 6 10Z");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="z3sw35bum"/><path class="erdrku2_o"/><path class="jku_0kb9c"/></g>`,
		"fallback": "solar:server-x-line-duotone",
	});
}

export default Component;
