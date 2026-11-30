import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gakjz0bue.css';
import '../../css/w/wraebz6aq.css';
import '../../css/v/vktdhdc-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gakjz0bue"/><path class="wraebz6aq"/><path class="vktdhdc-c"/></g>`,
		"fallback": "kineticons:headset-filled",
	});
}

export default Component;
