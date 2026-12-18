import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/at9vis2lk.css';
import '../../css/f/fou8_rbhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="at9vis2lk"/><line x1="16.5" x2="21" y1="12.5" y2="12.5"/><path class="fou8_rbhl"/></g>`,
		"fallback": "nodo:frying-pan",
	});
}

export default Component;
