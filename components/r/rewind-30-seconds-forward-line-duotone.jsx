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
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.tn7wzlbew {
  d: path("M7.5 9.8C7.7 8.95 8.4 8.5 9.25 8.5C10.2165 8.5 11 9.2835 11 10.25C11 11.2165 10.2165 12 9.25 12M9.25 12H8.85M9.25 12C10.2165 12 11 12.7835 11 13.75C11 14.7165 10.2165 15.5 9.25 15.5C8.4 15.5 7.7 15.05 7.5 14.2");
}

.u6jmokbzs {
  d: path("M13 10.25V13.75C13 14.7165 13.7835 15.5 14.75 15.5C15.7165 15.5 16.5 14.7165 16.5 13.75V10.25C16.5 9.2835 15.7165 8.5 14.75 8.5C13.7835 8.5 13 9.2835 13 10.25Z");
}

.uglk1dszs {
  d: path("M10 4.5L12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 7.89936 19.5318 4.3752 16 2.83209");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="uglk1dszs"/><path class="tn7wzlbew"/><path class="u6jmokbzs"/></g>`,
		"fallback": "solar:rewind-30-seconds-forward-line-duotone",
	});
}

export default Component;
