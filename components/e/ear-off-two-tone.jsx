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

.qg3yg2bpx {
  d: path("M11.838 6.5052C10.5864 6.5852 9.5852 7.5864 9.5052 8.838M22 2L2 22");
}

.qolbjfbqq {
  stroke-opacity: 0.4;
  d: path("M5 9C5 5.134 8.134 2 12 2C13.2506 2 14.4246 2.3279 15.4406 2.9025M18.2181 5.7819C18.7177 6.7454 19 7.8397 19 9C19 13.4936 15.4839 12.0806 14 19.5C13.5 22 11.821 22 11 22C10.0842 22 9.2643 21.5897 8.714 20.9429");
}
</style><g class="nrj6p8qat"><path class="qolbjfbqq"/><path class="qg3yg2bpx"/></g>`,
		"fallback": "keyline-icons:ear-off-two-tone",
	});
}

export default Component;
