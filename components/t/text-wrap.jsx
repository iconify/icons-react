import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ai03vrpad.css';
import '../../css/m/mbzso6gsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="5" y2="5"/><path class="ai03vrpad"/><path class="mbzso6gsp"/><line x1="3.5" x2="8" y1="18" y2="18"/></g>`,
		"fallback": "nodo:text-wrap",
	});
}

export default Component;
