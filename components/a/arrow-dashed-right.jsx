import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n-5xw6n1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="4.5" y1="12" y2="12"/><line x1="9" x2="10.5" y1="12" y2="12"/><line x1="15" x2="20" y1="12" y2="12"/><path class="n-5xw6n1b"/></g>`,
		"fallback": "nodo:arrow-dashed-right",
	});
}

export default Component;
