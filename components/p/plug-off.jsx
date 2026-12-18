import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tly_d9j_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tly_d9j_v"/><line x1="15" x2="15" y1="7" y2="3"/><line x1="12" x2="12" y1="16.5" y2="21"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:plug-off",
	});
}

export default Component;
