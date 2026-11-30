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
		"content": `<style>.b-v4fcv1t {
  d: path("M7.5 10.346C7.5 9.3265 8.28335 8.5 9.24967 8.5C10.216 8.5 10.9993 9.3265 10.9993 10.346C10.9993 11.3656 10.6174 11.856 9.9421 12.7571L7.5 15.5H10.9993");
}

.fj34pccpb {
  d: path("M14 4.5L12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C8.7288 22 5.82446 20.4293 4 18.001M8 2.83209C6.87754 3.32251 5.86251 4.01303 5 4.85857C3.14864 6.67349 2 9.20261 2 12C2 12.6849 2.06886 13.3538 2.20004 14");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.u6jmokbzs {
  d: path("M13 10.25V13.75C13 14.7165 13.7835 15.5 14.75 15.5C15.7165 15.5 16.5 14.7165 16.5 13.75V10.25C16.5 9.2835 15.7165 8.5 14.75 8.5C13.7835 8.5 13 9.2835 13 10.25Z");
}
</style><g class="hntgybcog"><path class="fj34pccpb"/><path class="u6jmokbzs"/><path class="b-v4fcv1t"/></g>`,
		"fallback": "solar:rewind-20-seconds-back-broken",
	});
}

export default Component;
