import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/km0tn-o8c.css';
import '../../css/s/sber0wbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="km0tn-o8c"/><path class="sber0wbjx wm-s"/></g>`,
		"fallback": "withicons:champagne-toast",
	});
}

export default Component;
