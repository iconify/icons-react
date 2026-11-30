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
		"content": `<style>.e2lswfy5a {
  d: path("M19.8999 16.8V21");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.u-bft5bqx {
  d: path("M17.7998 18.8999H21.9998");
}

.zedhrjbgz {
  d: path("M21.8247 14.3064C21.7379 14.0129 21.6082 13.7798 21.4142 13.5858C20.8284 13 19.8856 13 18 13H6C4.1144 13 3.1716 13 2.5858 13.5858C2 14.1716 2 15.1144 2 17C2 18.8856 2 19.8284 2.5858 20.4142C3.1716 21 4.1144 21 6 21H15.4521M11 6H18M6 6H8M11 17H15.2875M6 17H8M6 10H18C19.8856 10 20.8284 10 21.4142 9.4142C22 8.8284 22 7.8856 22 6C22 4.1144 22 3.1716 21.4142 2.5858C20.8284 2 19.8856 2 18 2H6C4.1144 2 3.1716 2 2.5858 2.5858C2 3.1716 2 4.1144 2 6C2 7.8856 2 8.8284 2.5858 9.4142C3.1716 10 4.1144 10 6 10Z");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="zedhrjbgz"/><path class="u-bft5bqx"/><path class="e2lswfy5a"/></g>`,
		"fallback": "solar:server-plus-line-duotone",
	});
}

export default Component;
