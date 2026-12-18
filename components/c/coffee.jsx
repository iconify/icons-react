import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wz0gfixhu.css';
import '../../css/j/j3v-8eb0t.css';
import '../../css/w/w8chbn9mo.css';
import '../../css/r/rf45jc_2e.css';
import '../../css/p/pnj1onbap.css';
import '../../css/q/qym69qb-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="wz0gfixhu"/><path class="j3v-8eb0t"/><path class="w8chbn9mo"/><path class="rf45jc_2e"/><path class="pnj1onbap"/><path class="qym69qb-j"/></g>`,
		"fallback": "biskit:coffee",
	});
}

export default Component;
