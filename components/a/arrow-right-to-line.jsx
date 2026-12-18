import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gu83ywb-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="15.5" y1="12" y2="12"/><path class="gu83ywb-b"/><line x1="20" x2="20" y1="5" y2="19"/></g>`,
		"fallback": "nodo:arrow-right-to-line",
	});
}

export default Component;
