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

.e4gprub3j {
  d: path("M11 17H15.4024");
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

.lnvikf8mg {
  d: path("M17.5 19.35L19.1 20.95L22 17.55");
}

.r3ctkgbit {
  d: path("M11 6H18");
}

.shmyiktil {
  d: path("M21.8513 14.4035C21.7652 14.0636 21.6291 13.8007 21.4142 13.5858C20.8284 13 19.8856 13 18 13H6C4.1144 13 3.1716 13 2.5858 13.5858C2 14.1716 2 15.1144 2 17C2 18.8856 2 19.8284 2.5858 20.4142C3.1716 21 4.1144 21 6 21H14.8167");
}
</style><g class="hntgybcog"><path class="shmyiktil"/><path class="clvjwbc-x"/><path class="r3ctkgbit"/><path class="gdo7kub5u"/><path class="e4gprub3j"/><path class="f72hono6k"/><path class="lnvikf8mg"/></g>`,
		"fallback": "solar:server-check-linear",
	});
}

export default Component;
