import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o8bk8_buj.css';
import '../../css/v/vl1e3obhy.css';
import '../../css/o/oqfv9rb9x.css';
import '../../css/w/w86mmpmor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o8bk8_buj"/><path class="vl1e3obhy"/><path class="oqfv9rb9x"/><path class="w86mmpmor"/></g>`,
		"fallback": "kineticons:door-closed-duotone",
	});
}

export default Component;
