import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x_e037bik.css';
import '../../css/z/z-k1jzbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x_e037bik"/><path class="z-k1jzbht"/></g>`,
		"fallback": "kineticons:thermometer-filled",
	});
}

export default Component;
