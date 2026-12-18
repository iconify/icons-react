import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g0s2jnbns.css';
import '../../css/j/jvsut_9qk.css';
import '../../css/g/glzccab7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="16.25" x2="10.5" y1="3" y2="16.5"/><path class="g0s2jnbns"/><circle class="jvsut_9qk"/><path class="glzccab7x"/></g>`,
		"fallback": "nodo:golf-club",
	});
}

export default Component;
