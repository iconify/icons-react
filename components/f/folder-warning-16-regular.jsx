import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.lxe9zcrod {
  fill: currentColor;
  d: path("M10.603 7.554a1.001 1.001 0 0 1 1.79-.001l3.5 6.999A1 1 0 0 1 14.998 16H8.002a1 1 0 0 1-.896-1.448zm.895 6.445a.5.5 0 1 0 0 1.001a.5.5 0 0 0 0-1.001M5.586 2a1.5 1.5 0 0 1 1.06.44L8.207 4H12.5A2.5 2.5 0 0 1 15 6.5v4.02l-1-2V6.5A1.5 1.5 0 0 0 12.5 5H8.207l-1.56 1.56A1.5 1.5 0 0 1 5.585 7H2v4.5A1.5 1.5 0 0 0 3.5 13h3.27l-.5 1H3.5A2.5 2.5 0 0 1 1 11.5v-7A2.5 2.5 0 0 1 3.5 2zm5.912 6.995a.5.5 0 0 0-.5.5v3.002a.501.501 0 0 0 1 0V9.495a.5.5 0 0 0-.5-.5M3.5 3A1.5 1.5 0 0 0 2 4.5V6h3.586a.5.5 0 0 0 .353-.146L7.293 4.5L5.939 3.146A.5.5 0 0 0 5.586 3z");
}
</style><path class="lxe9zcrod"/>`,
		"fallback": "fluent:folder-warning-16-regular",
	});
}

export default Component;
