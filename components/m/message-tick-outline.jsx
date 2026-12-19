import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dg5pu0b3j.css';
import '../../css/w/w7aa2j4zb.css';
import '../../css/h/h8k1orxad.css';
import '../../css/l/ljtrztbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dg5pu0b3j"/><path class="w7aa2j4zb"/><path class="h8k1orxad"/><path class="ljtrztbdy"/></g>`,
		"fallback": "fmicon:message-tick-outline",
	});
}

export default Component;
