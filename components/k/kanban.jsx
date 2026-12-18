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
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="7.5" x2="7.5" y1="7.5" y2="16.5"/><line x1="12" x2="12" y1="7.5" y2="12.5"/><line x1="16.5" x2="16.5" y1="7.5" y2="14.5"/></g>`,
		"fallback": "nodo:kanban",
	});
}

export default Component;
