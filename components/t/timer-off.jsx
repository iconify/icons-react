import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_akl_bco.css';
import '../../css/o/o3xpd1qcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h_akl_bco"/><path class="o3xpd1qcp"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:timer-off",
	});
}

export default Component;
