import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nwj6c3bpp.css';
import '../../css/q/qkxnnni1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><circle class="nwj6c3bpp"/><path class="qkxnnni1k"/></g>`,
		"fallback": "withicons:avatar-person-wheelchair",
	});
}

export default Component;
