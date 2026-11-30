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

.jku_0kb9c {
  d: path("M22.0002 17.2L18.2002 21");
}

.r3ctkgbit {
  d: path("M11 6H18");
}

.s2ts9vbbw {
  d: path("M11 17H15.0564");
}

.xgvhjspym {
  d: path("M11 2H18C19.8856 2 20.8284 2 21.4142 2.5858C22 3.1716 22 4.1144 22 6C22 7.8856 22 8.8284 21.4142 9.4142C20.8284 10 19.8856 10 18 10H6C4.1144 10 3.1716 10 2.5858 9.4142C2 8.8284 2 7.8856 2 6C2 4.1144 2 3.1716 2.5858 2.5858C3.1716 2 4.1144 2 6 2H7");
}

.y-mkrebuh {
  d: path("M13 21H6C4.1144 21 3.1716 21 2.5858 20.4142C2 19.8284 2 18.8856 2 17C2 15.1144 2 14.1716 2.5858 13.5858C3.1716 13 4.1144 13 6 13H18C19.8856 13 20.8284 13 21.4142 13.5858C21.5508 13.7224 21.6555 13.8783 21.7358 14.0611");
}
</style><g class="hntgybcog"><path class="y-mkrebuh"/><path class="xgvhjspym"/><path class="r3ctkgbit"/><path class="gdo7kub5u"/><path class="s2ts9vbbw"/><path class="f72hono6k"/><path class="erdrku2_o"/><path class="jku_0kb9c"/></g>`,
		"fallback": "solar:server-x-broken",
	});
}

export default Component;
