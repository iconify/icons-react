import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_oszvbkj.css';
import '../../css/a/a1qxz5bhb.css';
import '../../css/w/w6_e62b1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b_oszvbkj"/><circle class="a1qxz5bhb"/><path class="w6_e62b1k"/></g>`,
		"fallback": "nodo:penguin",
	});
}

export default Component;
