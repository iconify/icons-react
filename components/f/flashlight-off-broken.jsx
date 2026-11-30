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
		"content": `<style>.a1np0db0u {
  d: path("M5.4585 2.0028C5.6195 2 5.7991 2 6.0001 2H13.0001");
}

.ayo73pbzj {
  d: path("M2 2L22 22");
}

.gpbsr7b-l {
  d: path("M17 2H18C18.9428 2 19.4142 2 19.7071 2.2929C20 2.5858 20 3.0572 20 4V4.1716C20 4.5803 20 4.7847 19.9239 4.9685C19.8478 5.1522 19.7032 5.2968 19.4142 5.5858L19.4142 5.5858L16.1716 8.8284L16.1716 8.8284C15.5935 9.4065 15.3045 9.6955 15.1522 10.0631C15.0071 10.4133 15.0003 10.8011 15 11.5444");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.oy7mftbso {
  d: path("M8.45557 5H19.5");
}

.qj6q5euxi {
  d: path("M15 10H13.4556");
}

.qlsep2bpk {
  d: path("M10 10H9");
}

.ruduxab7a {
  d: path("M4.5 5H5");
}

.u3vdo6b9m {
  d: path("M15 15V19C15 19.9319 15 20.3978 14.8478 20.7654C14.6448 21.2554 14.2554 21.6448 13.7654 21.8478C13.3978 22 12.9319 22 12 22C11.0681 22 10.6022 22 10.2346 21.8478C9.7446 21.6448 9.3552 21.2554 9.1522 20.7654C9 20.3978 9 19.9319 9 19V11.6569C9 10.8394 9 10.4306 8.8478 10.0631C8.6955 9.6955 8.4065 9.4065 7.8284 8.8284L4.5858 5.5858C4.2968 5.2968 4.1522 5.1522 4.0761 4.9685C4 4.7847 4 4.5803 4 4.1716V4");
}

.vma4mubrc {
  d: path("M12 13V15");
}
</style><g class="hntgybcog"><path class="gpbsr7b-l"/><path class="u3vdo6b9m"/><path class="a1np0db0u"/><path class="qj6q5euxi"/><path class="qlsep2bpk"/><path class="vma4mubrc"/><path class="ruduxab7a"/><path class="oy7mftbso"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:flashlight-off-broken",
	});
}

export default Component;
