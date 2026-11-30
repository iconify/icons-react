import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/enkbw2bag.css';
import '../../css/x/xm9pk0bcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="enkbw2bag"/><path class="xm9pk0bcv"/></g>`,
		"fallback": "kineticons:corner-up-right",
	});
}

export default Component;
