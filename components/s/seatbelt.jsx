import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dilyx4bal.css';
import '../../css/b/bevy7fbpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="dilyx4bal"/><path class="bevy7fbpf"/><line x1="8.5" x2="16.5" y1="11" y2="21"/></g>`,
		"fallback": "nodo:seatbelt",
	});
}

export default Component;
