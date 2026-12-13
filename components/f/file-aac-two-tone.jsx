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

.tjm-92bea {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8V11C21 11.5523 20.5523 12 20 12H4C3.4477 12 3 11.5523 3 11V6C3 3.2386 5.2386 1 8 1H14Z");
  stroke: none;
}

.y25zotqyj {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 22.2488L4.1869 15.2488L5.2009 15.2488L6.6371 22.2488M3.0664 20.7088L6.3214 20.7088M10.1859 22.2488L11.6228 15.2488L12.6368 15.2488L14.073 22.2488M10.5023 20.7088L13.7573 20.7088M21.25 16.2068C20.8103 15.455 19.9133 15.0884 19.0632 15.313C18.2132 15.5377 17.6223 16.2976 17.6228 17.1655L17.6228 20.3321C17.6223 21.2 18.2132 21.9599 19.0632 22.1846C19.9133 22.4093 20.8103 22.0426 21.25 21.2908");
}
</style><g class="nrj6p8qat"><path class="tjm-92bea"/><path class="a8tf071ib"/><path class="y25zotqyj"/></g>`,
		"fallback": "keyline-icons:file-aac-two-tone",
	});
}

export default Component;
