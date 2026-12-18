import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/ppdsb8yqe.css';
import '../../css/m/mhkrvpb0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ppdsb8yqe"/><path class="mhkrvpb0d"/></g>`,
		"fallback": "nodo:sleep-timer",
	});
}

export default Component;
