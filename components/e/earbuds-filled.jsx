import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l3_0s0bhf.css';
import '../../css/d/d46a-1tlf.css';
import '../../css/v/vxpn6mhcu.css';
import '../../css/n/necyhjw-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l3_0s0bhf"/><path class="d46a-1tlf"/><path class="vxpn6mhcu"/><path class="necyhjw-d"/></g>`,
		"fallback": "kineticons:earbuds-filled",
	});
}

export default Component;
