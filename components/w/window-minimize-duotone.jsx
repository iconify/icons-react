import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jguostd_b.css';
import '../../css/l/lam823bmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jguostd_b"/><path class="lam823bmv"/></g>`,
		"fallback": "kineticons:window-minimize-duotone",
	});
}

export default Component;
