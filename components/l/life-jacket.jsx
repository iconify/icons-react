import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/to0qb-6dr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="to0qb-6dr"/><line x1="12" x2="12" y1="8" y2="21"/><line x1="4.5" x2="19.5" y1="13" y2="13"/><line x1="4.5" x2="19.5" y1="17" y2="17"/></g>`,
		"fallback": "nodo:life-jacket",
	});
}

export default Component;
