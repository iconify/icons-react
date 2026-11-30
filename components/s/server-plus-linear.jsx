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
		"content": `<style>.clvjwbc-x {
  d: path("M6 10H18C19.8856 10 20.8284 10 21.4142 9.4142C22 8.8284 22 7.8856 22 6C22 4.1144 22 3.1716 21.4142 2.5858C20.8284 2 19.8856 2 18 2H6C4.1144 2 3.1716 2 2.5858 2.5858C2 3.1716 2 4.1144 2 6C2 7.8856 2 8.8284 2.5858 9.4142C3.1716 10 4.1144 10 6 10Z");
}

.dguccvc_f {
  d: path("M17.8 18.8999H22");
}

.e2lswfy5a {
  d: path("M19.8999 16.8V21");
}

.f72hono6k {
  d: path("M6 17H8");
}

.gdo7kub5u {
  d: path("M6 6H8");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.j8rrs30ua {
  d: path("M21.8247 14.3064C21.7379 14.0129 21.6082 13.7798 21.4142 13.5858C20.8284 13 19.8856 13 18 13H6C4.1144 13 3.1716 13 2.5858 13.5858C2 14.1716 2 15.1144 2 17C2 18.8856 2 19.8284 2.5858 20.4142C3.1716 21 4.1144 21 6 21H15.4521");
}

.r3ctkgbit {
  d: path("M11 6H18");
}

.x3oz1ib1e {
  d: path("M11 17H15.2875");
}
</style><g class="hntgybcog"><path class="j8rrs30ua"/><path class="clvjwbc-x"/><path class="r3ctkgbit"/><path class="gdo7kub5u"/><path class="x3oz1ib1e"/><path class="f72hono6k"/><path class="dguccvc_f"/><path class="e2lswfy5a"/></g>`,
		"fallback": "solar:server-plus-linear",
	});
}

export default Component;
