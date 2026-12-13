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
		"content": `<style>.a8tf071ib {
  d: path("M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rbkcm0muz {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M6.3269 16.2068C5.8934 15.455 5.0087 15.0884 4.1705 15.313C3.3322 15.5377 2.7495 16.2976 2.75 17.1655L2.75 20.3321C2.7495 21.2 3.3322 21.9599 4.1705 22.1846C5.0087 22.4093 5.8934 22.0426 6.3269 21.2908M13.9158 16.5318C13.6288 15.7158 12.8618 15.2488 11.9998 15.2488C10.9459 15.2488 10.0829 16.0658 10.0829 17.1158C10.0829 19.5658 13.9158 17.9318 13.9158 20.3818C13.9158 21.4318 13.0538 22.2488 11.9998 22.2488C11.1368 22.2488 10.3699 21.7818 10.0829 20.9658M17.4167 15.2488L19.3334 22.2488L21.25 15.2488");
}

.tjm-92bea {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8V11C21 11.5523 20.5523 12 20 12H4C3.4477 12 3 11.5523 3 11V6C3 3.2386 5.2386 1 8 1H14Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="tjm-92bea"/><path class="a8tf071ib"/><path class="rbkcm0muz"/></g>`,
		"fallback": "keyline-icons:file-csv-two-tone",
	});
}

export default Component;
