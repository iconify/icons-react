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
		"content": `<g class="hntgybcog"><line x1="11.25" x2="6.25" y1="3.5" y2="20.5"/><line x1="17.75" x2="12.75" y1="3.5" y2="20.5"/></g>`,
		"fallback": "nodo:code-comment",
	});
}

export default Component;
