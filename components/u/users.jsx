import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/buk9f0brs.css';
import '../../css/q/q0w-91b-h.css';
import '../../css/h/hntbbqgcc.css';
import '../../css/k/k1622pxzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="buk9f0brs"/><path class="q0w-91b-h"/><path class="hntbbqgcc"/><path class="k1622pxzy"/></g>`,
		"fallback": "biskit:users",
	});
}

export default Component;
