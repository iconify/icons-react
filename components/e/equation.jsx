import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lpkzmibhz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="8" y1="10" y2="16"/><line x1="8" x2="3" y1="10" y2="16"/><line x1="10.25" x2="13.75" y1="11" y2="11"/><line x1="10.25" x2="13.75" y1="14.5" y2="14.5"/><path class="lpkzmibhz"/></g>`,
		"fallback": "nodo:equation",
	});
}

export default Component;
