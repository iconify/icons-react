import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ndjujrbmh.css';
import '../../css/z/zauubkbqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ndjujrbmh"/><path class="zauubkbqr"/></g>`,
		"fallback": "nodo:trekking-pole",
	});
}

export default Component;
