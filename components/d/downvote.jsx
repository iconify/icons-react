import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yioc8kk3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yioc8kk3p"/><line x1="6.5" x2="17.5" y1="3.5" y2="3.5"/></g>`,
		"fallback": "nodo:downvote",
	});
}

export default Component;
