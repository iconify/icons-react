import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqo6152hl.css';
import '../../css/t/t05e5mlvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="tqo6152hl"/><line x1="8.5" x2="15.5" y1="6" y2="6"/><line x1="8.5" x2="15.5" y1="9" y2="9"/><path class="t05e5mlvv"/></g>`,
		"fallback": "nodo:face-blur",
	});
}

export default Component;
