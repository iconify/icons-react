import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.qctuecbkl {
  fill: currentColor;
  d: path("M13.603 10.554a1.001 1.001 0 0 1 1.79-.001l3.5 6.999A1 1 0 0 1 17.998 19h-6.996a1 1 0 0 1-.896-1.448zm.895 6.445a.5.5 0 1 0 0 1.001a.5.5 0 0 0 0-1.001M15.5 5A2.5 2.5 0 0 1 18 7.5v6.02l-1.707-3.414c-.738-1.475-2.843-1.474-3.58.001L9.27 17H4.5A2.5 2.5 0 0 1 2 14.5V8h5.086a1.5 1.5 0 0 0 1.06-.44L10.707 5zm-1.002 6.995a.5.5 0 0 0-.5.5v3.002a.501.501 0 0 0 1 0v-3.002a.5.5 0 0 0-.5-.5M6.982 3c.464 0 .91.185 1.238.513l1.28 1.28l-2.06 2.06A.5.5 0 0 1 7.085 7H2V5.5A2.5 2.5 0 0 1 4.5 3z");
}
</style><path class="qctuecbkl"/>`,
		"fallback": "fluent:folder-warning-20-filled",
	});
}

export default Component;
