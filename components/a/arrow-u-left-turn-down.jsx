import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hbxn_6r1b.css';
import '../../css/x/xep2b_bfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hbxn_6r1b"/><path class="xep2b_bfq"/></g>`,
		"fallback": "nodo:arrow-u-left-turn-down",
	});
}

export default Component;
