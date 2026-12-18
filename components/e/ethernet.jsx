import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/j/j4o0wcqxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="j4o0wcqxh"/><line x1="10.5" x2="10.5" y1="14" y2="16.5"/><line x1="13.5" x2="13.5" y1="14" y2="16.5"/></g>`,
		"fallback": "nodo:ethernet",
	});
}

export default Component;
