import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i992accyc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i992accyc"/><line x1="4.5" x2="19.5" y1="8.5" y2="8.5"/><line x1="4.5" x2="19.5" y1="15" y2="15"/><line x1="12" x2="12" y1="10.75" y2="12.75"/></g>`,
		"fallback": "nodo:shin-guard",
	});
}

export default Component;
