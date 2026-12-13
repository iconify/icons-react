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

.ab7iaj-5j {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M4.2561 15.25L4.2561 21C4.2561 21.6904 3.6951 22.25 3.0031 22.25C2.311 22.25 1.75 21.6904 1.75 21M7.6644 22.25L8.9175 15.25L9.9199 15.25L11.173 22.25M7.9401 20.71L10.8973 20.71M13.5287 15.25L14.9572 22.25L16.3857 15.25M18.7414 22.25L19.9945 15.25L20.9969 15.25L22.25 22.25M19.0171 20.71L21.9743 20.71");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="ab7iaj-5j"/></g>`,
		"fallback": "keyline-icons:file-java",
	});
}

export default Component;
