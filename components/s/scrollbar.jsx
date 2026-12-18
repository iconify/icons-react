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
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="17.5" x2="17.5" y1="6.5" y2="11"/><line x1="6.5" x2="13" y1="7.5" y2="7.5"/><line x1="6.5" x2="13" y1="12" y2="12"/><line x1="6.5" x2="11" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:scrollbar",
	});
}

export default Component;
