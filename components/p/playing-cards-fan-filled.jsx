import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/criru6mbh.css';
import '../../css/k/k2m47zbvm.css';
import '../../css/e/e63hjvcul.css';
import '../../css/u/uswo3gbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="criru6mbh"/><path class="k2m47zbvm"/><path class="e63hjvcul"/><path class="uswo3gbht"/></g>`,
		"fallback": "kineticons:playing-cards-fan-filled",
	});
}

export default Component;
