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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s2ow1_2gl {
  d: path("M21.7071 12.7071L14.7071 19.7071C14.4211 19.9931 13.991 20.0787 13.6173 19.9239C13.2436 19.7691 13 19.4045 13 19L13 17C13 16.4477 12.5523 16 12 16L7 16C6.4477 16 6 15.5523 6 15L6 9C6 8.4477 6.4477 8 7 8L12 8C12.5523 8 13 7.5523 13 7L13 5C13 4.5955 13.2436 4.2309 13.6173 4.0761C13.991 3.9213 14.4211 4.0069 14.7071 4.2929L21.7071 11.2929C22.0976 11.6834 22.0976 12.3166 21.7071 12.7071ZM2 8L2 16");
}

.sr3ffdbni {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13.2344 3.1523C13.9818 2.84268 14.8421 3.01397 15.4141 3.58589L22.4141 10.5859C23.1951 11.3669 23.1951 12.633 22.4141 13.414L15.4141 20.414C14.8421 20.9859 13.9818 21.1572 13.2344 20.8476C12.4871 20.538 12 19.8088 12 19L12 17L7 17C5.89543 17 5.00003 16.1045 5 15L5 8.99995C5.00003 7.89539 5.89543 6.99995 7 6.99995L12 6.99995L12 4.99995C12 4.19113 12.4871 3.46194 13.2344 3.1523Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="sr3ffdbni"/><path class="s2ow1_2gl"/></g>`,
		"fallback": "keyline-icons:arrow-big-right-dash-two-tone",
	});
}

export default Component;
