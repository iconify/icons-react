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
		"content": `<style>.ktdt_y8-u {
  stroke-opacity: 0.4;
  d: path("M9.4191 4.5809L12 2L14.5809 4.5809M20.9823 13.9947L22 17.5L18.4947 18.5177M5.5053 18.5177L2 17.5L3.0177 13.9947M12 2L12 7.25M22 17.5L16.162 14.2891M2 17.5L7.838 14.2891");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.of-71gbvk {
  d: path("M3.0177 10.0053L2 6.5L5.5053 5.4823M18.4947 5.4823L22 6.5L20.9823 10.0053M14.5809 19.4191L12 22L9.4191 19.4191M2 6.5L12 12L22 6.5M12 12L12 22");
}
</style><g class="nrj6p8qat"><path class="ktdt_y8-u"/><path class="of-71gbvk"/></g>`,
		"fallback": "keyline-icons:box-expand-two-tone",
	});
}

export default Component;
