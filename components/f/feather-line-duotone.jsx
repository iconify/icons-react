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
		"content": `<style>.ctwrrhb0f {
  d: path("M19.7846 4.31381C17.7846 2.91381 14.1846 3.91381 11.3846 6.71381C10.5846 7.51381 9.98465 8.31381 9.38465 9.11381C9.98465 9.01381 10.6846 9.21381 10.8846 9.61381C10.2846 9.81381 9.38465 9.91381 8.58465 10.5138C6.58465 12.3138 5.38465 14.9138 5.78465 17.7138C8.58465 18.1138 11.3846 16.9138 13.3846 14.9138C14.0846 14.2138 14.4846 13.4138 14.6846 12.7138C14.2846 12.5138 14.1846 11.9138 14.4846 11.6138C15.1846 11.8138 15.9846 11.5138 16.7846 10.7138C19.5846 7.91381 20.9846 5.51381 19.7846 4.31381Z");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.nv5elnxaz {
  d: path("M16.1842 7.91379L3.78418 20.3138");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="ctwrrhb0f"/><path class="nv5elnxaz"/></g>`,
		"fallback": "solar:feather-line-duotone",
	});
}

export default Component;
