import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-ewlnbqg.css';
import '../../css/l/l2yo6hb1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h-ewlnbqg"/><line x1="7.25" x2="9.75" y1="18" y2="18"/><path class="l2yo6hb1n"/></g>`,
		"fallback": "nodo:sms",
	});
}

export default Component;
