import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dx0s7nujl.css';
import '../../css/t/ttgr7q4nl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dx0s7nujl"/><path class="ttgr7q4nl"/></g>`,
		"fallback": "kineticons:plane-filled",
	});
}

export default Component;
