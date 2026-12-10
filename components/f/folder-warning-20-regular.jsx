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
		"content": `<style>.yd1zcv3mn {
  fill: currentColor;
  d: path("M13.603 10.554a1.001 1.001 0 0 1 1.79-.001l3.5 6.999A1 1 0 0 1 17.998 19h-6.996a1 1 0 0 1-.896-1.448zm.895 6.445a.5.5 0 1 0 0 1.001a.5.5 0 0 0 0-1.001M6.982 3c.464 0 .91.185 1.238.513L9.707 5H15.5A2.5 2.5 0 0 1 18 7.5v6.02l-1-2V7.5A1.5 1.5 0 0 0 15.5 6H9.707l-1.56 1.56A1.5 1.5 0 0 1 7.085 8H3v6.5A1.5 1.5 0 0 0 4.5 16h5.27l-.5 1H4.5A2.5 2.5 0 0 1 2 14.5v-9A2.5 2.5 0 0 1 4.5 3zm7.516 8.995a.5.5 0 0 0-.5.5v3.002a.501.501 0 0 0 1 0v-3.002a.5.5 0 0 0-.5-.5M4.5 4A1.5 1.5 0 0 0 3 5.5V7h4.086a.5.5 0 0 0 .353-.146L8.793 5.5l-1.28-1.28a.75.75 0 0 0-.53-.22z");
}
</style><path class="yd1zcv3mn"/>`,
		"fallback": "fluent:folder-warning-20-regular",
	});
}

export default Component;
