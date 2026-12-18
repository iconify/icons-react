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
		"content": `<g class="hntgybcog"><line x1="9" x2="9" y1="4.5" y2="19.5"/><line x1="15" x2="15" y1="4.5" y2="19.5"/></g>`,
		"fallback": "nodo:parallel",
	});
}

export default Component;
