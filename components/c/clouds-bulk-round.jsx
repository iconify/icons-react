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

.qc33ic53y {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.111 22a4.111 4.111 0 0 1-.702-8.163a5.34 5.34 0 0 1 2.2-2.42a5.48 5.48 0 0 1 3.512-.642c1.928.29 3.511 1.557 4.181 3.394q.23.633.312 1.301a3.333 3.333 0 0 1-.947 6.53Z");
}

.ren9-_bxp {
  d: path("M9.409 5.171a5.33 5.33 0 0 1 2.2-2.42a5.48 5.48 0 0 1 3.512-.643c1.929.29 3.511 1.558 4.182 3.395q.228.632.311 1.3a3.335 3.335 0 0 1 .351 6.268a3.3 3.3 0 0 1-1.298.262a1 1 0 0 1-.709-1.705l.002-.002a1 1 0 0 1 .707-.293A1.33 1.33 0 0 0 20 10a1.33 1.33 0 0 0-1.333-1.333a1 1 0 0 1-.688-.275h-.001a1 1 0 0 1-.311-.725c-.001-.925-.242-1.829-.866-2.532a3.3 3.3 0 0 0-1.977-1.049a3.48 3.48 0 0 0-2.225.403c-.757.431-1.265 1.118-1.539 1.938a1 1 0 0 1-.949.684a2.11 2.11 0 0 0-2.022 1.503A1.002 1.002 0 0 1 6.25 8.8a1 1 0 0 1-.077-.762a4.1 4.1 0 0 1 1.338-2.001a4.1 4.1 0 0 1 1.898-.866");
}
</style><g class="cuyn6tgcc"><path class="qc33ic53y"/><path class="ren9-_bxp"/></g>`,
		"fallback": "coolicons:clouds-bulk-round",
	});
}

export default Component;
