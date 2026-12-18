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
		"content": `<g class="hntgybcog"><line x1="7" x2="17" y1="7" y2="17"/><line x1="17" x2="7" y1="7" y2="17"/></g>`,
		"fallback": "nodo:multiply",
	});
}

export default Component;
