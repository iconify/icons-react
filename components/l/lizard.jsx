import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ap-jkmb6n.css';
import '../../css/j/jf_dy57xh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ap-jkmb6n"/><path class="jf_dy57xh"/></g>`,
		"fallback": "nodo:lizard",
	});
}

export default Component;
