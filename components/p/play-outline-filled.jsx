import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f8qcezv0t.css';
import '../../css/y/y_q17svsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f8qcezv0t"/><path class="y_q17svsz"/></g>`,
		"fallback": "kineticons:play-outline-filled",
	});
}

export default Component;
