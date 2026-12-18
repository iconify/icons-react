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
		"content": `<g class="hntgybcog"><line x1="4.75" x2="4" y1="6.5" y2="10.5"/><line x1="8.25" x2="7.5" y1="6.5" y2="10.5"/><line x1="16.5" x2="15.75" y1="13.5" y2="17.5"/><line x1="20" x2="19.25" y1="13.5" y2="17.5"/><line x1="4" x2="12.5" y1="15.5" y2="15.5"/><line x1="11.5" x2="20" y1="8.5" y2="8.5"/></g>`,
		"fallback": "nodo:symbol-string",
	});
}

export default Component;
