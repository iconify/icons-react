import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w0ojk3bdp.css';
import '../../css/z/zcs-8d2tb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w0ojk3bdp"/><path class="zcs-8d2tb"/></g>`,
		"fallback": "kineticons:radical-sign-duotone",
	});
}

export default Component;
