import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lbcs_3b1z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="21" x2="3" y1="12" y2="12"/><path class="lbcs_3b1z"/></g>`,
		"fallback": "nodo:arrow-long-left",
	});
}

export default Component;
