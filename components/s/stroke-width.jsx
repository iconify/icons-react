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
		"content": `<g class="hntgybcog"><line x1="4" x2="20" y1="5" y2="5"/><line x1="4" x2="20" y1="10.25" y2="10.25"/><line x1="4" x2="20" y1="11" y2="11"/><line x1="4" x2="20" y1="16" y2="16"/><line x1="4" x2="20" y1="16.75" y2="16.75"/><line x1="4" x2="20" y1="17.5" y2="17.5"/><line x1="4" x2="20" y1="18.25" y2="18.25"/></g>`,
		"fallback": "nodo:stroke-width",
	});
}

export default Component;
