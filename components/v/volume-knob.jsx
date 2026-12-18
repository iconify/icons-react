import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1m15dbht.css';
import '../../css/o/ok-0_xb6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="q1m15dbht"/><path class="ok-0_xb6s"/></g>`,
		"fallback": "nodo:volume-knob",
	});
}

export default Component;
