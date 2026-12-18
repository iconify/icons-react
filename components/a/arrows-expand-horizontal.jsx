import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dny9wztgj.css';
import '../../css/l/lw5q9cc5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="4.5" y2="19.5"/><line x1="8.5" x2="3" y1="12" y2="12"/><path class="dny9wztgj"/><line x1="15.5" x2="21" y1="12" y2="12"/><path class="lw5q9cc5m"/></g>`,
		"fallback": "nodo:arrows-expand-horizontal",
	});
}

export default Component;
