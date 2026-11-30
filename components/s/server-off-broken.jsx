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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.eo2425bwx {
  d: path("M13 21H6C4.1144 21 3.1716 21 2.5858 20.4142C2 19.8284 2 18.8856 2 17C2 15.1144 2 14.1716 2.5858 13.5858C3.1716 13 4.1144 13 6 13H13");
}

.f72hono6k {
  d: path("M6 17H8");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.omkutgb2b {
  d: path("M5.45605 2.0006C5.62805 2 5.80915 2 5.99985 2H6.99985");
}

.r3ctkgbit {
  d: path("M11 6H18");
}

.t90gzcqqk {
  d: path("M10 9.99989H6C4.1144 9.99989 3.1716 9.99989 2.5858 9.41409C2 8.82829 2 7.88549 2 5.99989C2 4.11429 2 3.17149 2.5858 2.58569");
}

.umkuibcdz {
  d: path("M11 17H17");
}

.xdljh2fon {
  d: path("M16.4556 13H18C19.8856 13 20.8284 13 21.4142 13.5858C22 14.1716 22 15.1144 22 17C22 17.5969 22 18.0993 21.9814 18.5258");
}

.ylqj-pb6u {
  d: path("M11 2H18C19.8856 2 20.8284 2 21.4142 2.5858C22 3.1716 22 4.1144 22 6C22 7.8856 22 8.8284 21.4142 9.4142C20.8284 10 19.8856 10 18 10H13.4556");
}

.zyqd0r93e {
  d: path("M20.7929 20.793C20.1953 21.0001 19.3333 21.0001 18 21.0001H17");
}
</style><g class="hntgybcog"><path class="eo2425bwx"/><path class="xdljh2fon"/><path class="zyqd0r93e"/><path class="ylqj-pb6u"/><path class="t90gzcqqk"/><path class="omkutgb2b"/><path class="r3ctkgbit"/><path class="umkuibcdz"/><path class="f72hono6k"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:server-off-broken",
	});
}

export default Component;
