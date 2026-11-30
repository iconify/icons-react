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
		"content": `<style>.e4gprub3j {
  d: path("M11 17H15.4024");
}

.f72hono6k {
  d: path("M6 17H8");
}

.gdo7kub5u {
  d: path("M6 6H8");
}

.gzo07bc5g {
  d: path("M13 21H6C4.1144 21 3.1716 21 2.5858 20.4142C2 19.8284 2 18.8856 2 17C2 15.1144 2 14.1716 2.5858 13.5858C3.1716 13 4.1144 13 6 13H18C19.8856 13 20.8284 13 21.4142 13.5858C21.6291 13.8007 21.7652 14.0636 21.8513 14.4035");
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

.xgvhjspym {
  d: path("M11 2H18C19.8856 2 20.8284 2 21.4142 2.5858C22 3.1716 22 4.1144 22 6C22 7.8856 22 8.8284 21.4142 9.4142C20.8284 10 19.8856 10 18 10H6C4.1144 10 3.1716 10 2.5858 9.4142C2 8.8284 2 7.8856 2 6C2 4.1144 2 3.1716 2.5858 2.5858C3.1716 2 4.1144 2 6 2H7");
}
</style><g class="hntgybcog"><path class="gzo07bc5g"/><path class="xgvhjspym"/><path class="r3ctkgbit"/><path class="gdo7kub5u"/><path class="e4gprub3j"/><path class="f72hono6k"/><path class="lnvikf8mg"/></g>`,
		"fallback": "solar:server-check-broken",
	});
}

export default Component;
