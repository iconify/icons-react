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

.nznte5bei {
  fill: currentColor;
  d: path("M4.5 5.573L12 9.323L19.5 5.573L19.5 12.9659C19.5 13.5341 19.179 14.0535 18.6708 14.3076L12.6708 17.3076C12.2485 17.5187 11.7515 17.5187 11.3292 17.3076L5.3292 14.3076C4.821 14.0535 4.5 13.5341 4.5 12.9659Z");
  stroke: none;
}

.zs_j2tb5s {
  d: path("M11.3292 2.1584C11.7515 1.9473 12.2485 1.9473 12.6708 2.1584L18.6708 5.1584C19.179 5.4125 19.5 5.9319 19.5 6.5001L19.5 12.9659C19.5 13.5341 19.179 14.0535 18.6708 14.3076L12.6708 17.3076C12.2485 17.5187 11.7515 17.5187 11.3292 17.3076L5.3292 14.3076C4.821 14.0535 4.5 13.5341 4.5 12.9659L4.5 6.5001C4.5 5.9319 4.821 5.4125 5.3292 5.1584ZM5 5.823L12 9.323L19 5.823M12 9.323L12 17.466M2 17.118L11.5528 21.8944C11.8343 22.0352 12.1657 22.0352 12.4472 21.8944L22 17.118");
}
</style><g class="nrj6p8qat"><path class="nznte5bei"/><path class="zs_j2tb5s"/></g>`,
		"fallback": "keyline-icons:box-stage-fill",
	});
}

export default Component;
