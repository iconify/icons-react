import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yb6s-j0nw.css';
import '../../css/m/m6dpgeoir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yb6s-j0nw"/><path class="m6dpgeoir"/></g>`,
		"fallback": "kineticons:flag-filled",
	});
}

export default Component;
