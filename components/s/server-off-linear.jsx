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
		"content": `<style>.abu6btb5x {
  d: path("M2.5858 2.58569C2 3.17149 2 4.11429 2 5.99989C2 7.88549 2 8.82829 2.5858 9.41409C3.1716 9.99989 4.1144 9.99989 6 9.99989H10");
}

.ayo73pbzj {
  d: path("M2 2L22 22");
}

.c1t0d5hcw {
  d: path("M13 13H6C4.1144 13 3.1716 13 2.5858 13.5858C2 14.1716 2 15.1144 2 17C2 18.8856 2 19.8284 2.5858 20.4142C3.1716 21 4.1144 21 6 21H18C19.3333 21 20.1953 21 20.7929 20.7929");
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

.idrt0dbkg {
  d: path("M21.9814 18.5258C22 18.0993 22 17.5969 22 17C22 15.1144 22 14.1716 21.4142 13.5858C20.8284 13 19.8856 13 18 13H16.4556");
}

.ie984cbnm {
  d: path("M13.4557 10H18.0001C19.8857 10 20.8285 10 21.4143 9.4142C22.0001 8.8284 22.0001 7.8856 22.0001 6C22.0001 4.1144 22.0001 3.1716 21.4143 2.5858C20.8285 2 19.8857 2 18.0001 2H6.0001C5.8094 2 5.6283 2 5.4563 2.0006");
}

.r3ctkgbit {
  d: path("M11 6H18");
}

.umkuibcdz {
  d: path("M11 17H17");
}
</style><g class="hntgybcog"><path class="c1t0d5hcw"/><path class="idrt0dbkg"/><path class="abu6btb5x"/><path class="ie984cbnm"/><path class="r3ctkgbit"/><path class="umkuibcdz"/><path class="f72hono6k"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:server-off-linear",
	});
}

export default Component;
