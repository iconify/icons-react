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
		"content": `<g class="hntgybcog"><line x1="6" x2="6" y1="4.5" y2="19.5"/><line x1="18" x2="18" y1="4.5" y2="19.5"/><line x1="6" x2="18" y1="12" y2="12"/></g>`,
		"fallback": "nodo:heading",
	});
}

export default Component;
