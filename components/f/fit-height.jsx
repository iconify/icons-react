import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4beqhuef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="7.5" y2="16.5"/><path class="u4beqhuef"/><line x1="4" x2="20" y1="4" y2="4"/><line x1="4" x2="20" y1="20" y2="20"/></g>`,
		"fallback": "nodo:fit-height",
	});
}

export default Component;
