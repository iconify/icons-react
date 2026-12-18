import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e3lev1bci.css';
import '../../css/t/t93n6iygg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e3lev1bci"/><path class="t93n6iygg"/></g>`,
		"fallback": "nodo:socket-wrench",
	});
}

export default Component;
