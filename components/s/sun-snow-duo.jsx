import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h4oaybclh.css';
import '../../css/n/nxb1qee-w.css';
import '../../css/p/p_n5j0y9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h4oaybclh wm-k"/><path class="nxb1qee-w wm-k"/><path class="p_n5j0y9e wm-a"/></g>`,
		"fallback": "withicons:sun-snow-duo",
	});
}

export default Component;
