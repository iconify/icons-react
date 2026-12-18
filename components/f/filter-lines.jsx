import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="20" y1="7" y2="7"/><line x1="7" x2="17" y1="12" y2="12"/><line x1="10" x2="14" y1="17" y2="17"/></g>`,
		"fallback": "nodo:filter-lines",
	});
}

export default Component;
