import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="14.5" x2="14.5" y1="6.25" y2="8.25"/><line x1="14.5" x2="14.5" y1="11" y2="13"/><line x1="14.5" x2="14.5" y1="15.75" y2="17.75"/></g>`,
		"fallback": "nodo:sidebar-right-dashed",
	});
}

export default Component;
