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
		"content": `<style>.x6x8d6u-w {
  fill: currentColor;
  d: path("M10.603 7.554a1.001 1.001 0 0 1 1.79-.001l3.5 6.999A1 1 0 0 1 14.998 16H8.002a1 1 0 0 1-.896-1.448zm.895 6.445a.5.5 0 1 0 0 1.001a.5.5 0 0 0 0-1.001M12.5 4A2.5 2.5 0 0 1 15 6.5v4.02l-1.707-3.414c-.738-1.475-2.843-1.474-3.58.001L6.27 14H3.5A2.5 2.5 0 0 1 1 11.5V7h4.586a1.5 1.5 0 0 0 1.06-.44L9.207 4zm-1.002 4.995a.5.5 0 0 0-.5.5v3.002a.501.501 0 0 0 1 0V9.495a.5.5 0 0 0-.5-.5M5.586 2a1.5 1.5 0 0 1 1.06.44L8 3.792l-2.06 2.06A.5.5 0 0 1 5.585 6H1V4.5A2.5 2.5 0 0 1 3.5 2z");
}
</style><path class="x6x8d6u-w"/>`,
		"fallback": "fluent:folder-warning-16-filled",
	});
}

export default Component;
