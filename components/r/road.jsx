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
		"content": `<g class="hntgybcog"><line x1="3.5" x2="8.5" y1="21" y2="3"/><line x1="20.5" x2="15.5" y1="21" y2="3"/><line x1="12" x2="12" y1="3.5" y2="5.5"/><line x1="12" x2="12" y1="9" y2="12"/><line x1="12" x2="12" y1="15.5" y2="20.5"/></g>`,
		"fallback": "nodo:road",
	});
}

export default Component;
