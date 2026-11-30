import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x8xyidb1n.css';
import '../../css/k/kx2rbnbut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x8xyidb1n"/><path class="x8xyidb1n"/><path class="kx2rbnbut"/></g>`,
		"fallback": "kineticons:phone-charging-duotone",
	});
}

export default Component;
