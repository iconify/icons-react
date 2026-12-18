import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tp1ro8ben.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tp1ro8ben"/><line x1="12" x2="12" y1="5" y2="19"/><line x1="9.5" x2="14.5" y1="19" y2="19"/></g>`,
		"fallback": "nodo:text-tool",
	});
}

export default Component;
