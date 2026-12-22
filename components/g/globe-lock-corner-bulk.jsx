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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.de59dlwev {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.928 10h-.004a4.99 4.99 0 0 0-4.544 3.073a1 1 0 0 1-.415.476a3.95 3.95 0 0 0-1.428 1.438A3.9 3.9 0 0 0 10 16.939a1 1 0 0 1-1.143.979a8 8 0 0 1-2.821-.968a8.04 8.04 0 0 1-3.617-4.381a8 8 0 0 1-.418-2.95a8 8 0 0 1 2.341-5.276a8 8 0 0 1 5.272-2.342a8 8 0 0 1 5.475 1.826a8 8 0 0 1 1.861 2.209a8 8 0 0 1 .968 2.821a1 1 0 0 1-.99 1.143");
}

.su3m6hdel {
  d: path("M6.026 11H3a1 1 0 0 1 0-2h3.026c.072-1.399.29-2.857.79-4.168c.267-.702.628-1.389 1.157-1.93C8.521 2.343 9.209 2 10 2s1.479.343 2.027.902c.529.541.89 1.228 1.157 1.93c.5 1.311.718 2.769.79 4.168H17a1 1 0 0 1 0 2H8.029c.066 1.152.245 2.378.655 3.457c.169.443.382.899.718 1.242c.159.162.363.301.598.301a1 1 0 0 1 0 2c-.791 0-1.479-.343-2.027-.902c-.529-.541-.89-1.228-1.157-1.93c-.5-1.311-.718-2.769-.79-4.168m2.003-2h3.942c-.066-1.152-.245-2.378-.655-3.457c-.169-.443-.382-.899-.718-1.242C10.439 4.139 10.235 4 10 4s-.439.139-.598.301c-.336.343-.549.799-.718 1.242c-.41 1.079-.589 2.305-.655 3.457M14 15a3 3 0 1 1 6 0a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2m2 0h2a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="de59dlwev"/><path class="su3m6hdel"/></g>`,
		"fallback": "coolicons:globe-lock-corner-bulk",
	});
}

export default Component;
