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
		"content": `<g class="hntgybcog"><line x1="6.5" x2="6.5" y1="7.5" y2="20.75"/><line x1="12" x2="12" y1="7.5" y2="20.75"/><line x1="17.5" x2="17.5" y1="7.5" y2="20.75"/><line x1="6.5" x2="10.5" y1="4.25" y2="4.25"/><line x1="13.5" x2="17.5" y1="4.25" y2="4.25"/></g>`,
		"fallback": "nodo:cricket-stumps",
	});
}

export default Component;
