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
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="5" y2="5"/><line x1="9" x2="20.5" y1="10" y2="10"/><line x1="9" x2="20.5" y1="15" y2="15"/><line x1="9" x2="16" y1="20" y2="20"/></g>`,
		"fallback": "nodo:hanging-indent",
	});
}

export default Component;
