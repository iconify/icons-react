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
		"content": `<style>.fe4a4gbup {
  fill: currentColor;
  d: path("M15 17C15.5523 17 16 17.4477 16 18C16 18.5523 15.5523 19 15 19C14.4477 19 14 18.5523 14 18C14 17.4477 14.4477 17 15 17Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u6f4-curr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 1L15 1C17.7614 1 20 3.2386 20 6L20 10C20 10.5523 19.5523 11 19 11L11 11C9.3431 11 8 12.3431 8 14L8 21.4641C8 21.8214 7.8094 22.1515 7.5 22.3301C7.1906 22.5088 6.8094 22.5088 6.5 22.3301C4.953 21.437 4 19.7863 4 18L4 6C4 3.2386 6.2386 1 9 1Z");
  stroke: none;
}

.yn_p0pb2o {
  d: path("M10.5 6L13.5 6M15 14C17.2091 14 19 15.7909 19 18C19 20.2091 17.2091 22 15 22C12.7909 22 11 20.2091 11 18C11 15.7909 12.7909 14 15 14Z");
}
</style><g class="nrj6p8qat"><path class="u6f4-curr"/><path class="yn_p0pb2o"/><path class="fe4a4gbup"/></g>`,
		"fallback": "keyline-icons:smartphone-record-duotone",
	});
}

export default Component;
