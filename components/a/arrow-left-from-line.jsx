import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/stjww5j2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="15.5" x2="3.5" y1="12" y2="12"/><path class="stjww5j2w"/><line x1="20" x2="20" y1="5" y2="19"/></g>`,
		"fallback": "nodo:arrow-left-from-line",
	});
}

export default Component;
