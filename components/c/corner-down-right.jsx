import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dndbn_m6y.css';
import '../../css/x/x_sizeyma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dndbn_m6y"/><path class="x_sizeyma"/></g>`,
		"fallback": "kineticons:corner-down-right",
	});
}

export default Component;
