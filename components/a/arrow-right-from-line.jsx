import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/ztqzjx3sh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="8.5" x2="20.5" y1="12" y2="12"/><path class="ztqzjx3sh"/><line x1="4" x2="4" y1="5" y2="19"/></g>`,
		"fallback": "nodo:arrow-right-from-line",
	});
}

export default Component;
