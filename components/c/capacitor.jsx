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
		"content": `<g class="hntgybcog"><line x1="10" x2="10" y1="5.5" y2="18.5"/><line x1="14" x2="14" y1="5.5" y2="18.5"/><line x1="3" x2="10" y1="12" y2="12"/><line x1="14" x2="21" y1="12" y2="12"/></g>`,
		"fallback": "nodo:capacitor",
	});
}

export default Component;
