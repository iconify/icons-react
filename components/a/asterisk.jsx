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
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="4" y2="20"/><line x1="18.93" x2="5.07" y1="8" y2="16"/><line x1="18.93" x2="5.07" y1="16" y2="8"/></g>`,
		"fallback": "nodo:asterisk",
	});
}

export default Component;
