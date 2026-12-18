import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ejbgxxbrn.css';
import '../../css/o/o-h_zpbds.css';
import '../../css/t/t0p2-tb8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="2.75" y2="4.75"/><path class="ejbgxxbrn"/><line x1="3" x2="21" y1="17" y2="17"/><circle class="o-h_zpbds"/><path class="t0p2-tb8k"/></g>`,
		"fallback": "nodo:surgery",
	});
}

export default Component;
