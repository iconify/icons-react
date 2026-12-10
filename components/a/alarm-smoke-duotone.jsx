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

.qpqs_f6fp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2L20 2C21.1046 2 22 2.8954 22 4C22 6.3029 20.7973 8.324 18.9779 9.7391C17.1598 11.1532 14.6894 12 12 12C9.3106 12 6.8402 11.1532 5.0221 9.7391C3.2027 8.324 2 6.3029 2 4C2 2.8954 2.8954 2 4 2Z");
  stroke: none;
}

.ugs30p-4m {
  d: path("M7.7 21C7.7 19.8 6.3 19.2 6.3 18C6.3 16.8 7.7 16.2 7.7 15M12.7 21C12.7 19.8 11.3 19.2 11.3 18C11.3 16.8 12.7 16.2 12.7 15M17.7 21C17.7 19.8 16.3 19.2 16.3 18C16.3 16.8 17.7 16.2 17.7 15");
}

.z3t45urkp {
  fill: currentColor;
  d: path("M12 6C12.5523 6 13 6.4477 13 7C13 7.5523 12.5523 8 12 8C11.4477 8 11 7.5523 11 7C11 6.4477 11.4477 6 12 6Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="qpqs_f6fp"/><path class="z3t45urkp"/><path class="ugs30p-4m"/></g>`,
		"fallback": "keyline-icons:alarm-smoke-duotone",
	});
}

export default Component;
