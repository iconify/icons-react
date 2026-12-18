import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kbvc9kbty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kbvc9kbty"/><line x1="16.5" x2="21" y1="6.5" y2="7.75"/><line x1="16.5" x2="21" y1="10.25" y2="11.5"/><line x1="16.5" x2="21" y1="14" y2="15.25"/><line x1="16.5" x2="21" y1="17.75" y2="19"/></g>`,
		"fallback": "nodo:headlight",
	});
}

export default Component;
