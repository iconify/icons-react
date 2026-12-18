import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9h25ub3w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="5" x2="19" y1="5" y2="19"/><path class="f9h25ub3w"/></g>`,
		"fallback": "nodo:move-diagonal-reverse",
	});
}

export default Component;
