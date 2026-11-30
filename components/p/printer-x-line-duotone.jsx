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
		"content": `<style>.bzjzch97w {
  d: path("M18.2002 18.2L22.0002 22");
}

.fdchvh6ki {
  d: path("M22.0002 18.2L18.2002 22");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.rkhjnsp8t {
  d: path("M9 10H6M19 14H5M17.983 6C17.9362 4.4466 17.7629 3.52 17.1216 2.8787C16.2429 2 14.8287 2 12.0003 2C9.17188 2 7.75768 2 6.87898 2.8787C6.23768 3.52 6.06438 4.4466 6.01758 6M15.051 21.9187C14.2691 22 13.2792 22 12 22C9.1716 22 7.7574 22 6.8787 21.1213C6 20.2426 6 18.8284 6 16V14M15 16.5H9M13 19H9M21.9187 15.051C22 14.2691 22 13.2792 22 12C22 9.1716 22 7.7574 21.1213 6.8787C20.2426 6 18.8284 6 16 6H8C5.1716 6 3.7574 6 2.8787 6.8787C2 7.7574 2 9.1716 2 12C2 14.8284 2 16.2426 2.8787 17.1213C3.52 17.7626 4.4466 17.9359 6 17.9827H6.0168");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="rkhjnsp8t"/><path class="bzjzch97w"/><path class="fdchvh6ki"/></g>`,
		"fallback": "solar:printer-x-line-duotone",
	});
}

export default Component;
