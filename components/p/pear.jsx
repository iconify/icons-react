import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l3usnub1z.css';
import '../../css/z/zugla8dok.css';
import '../../css/q/q73a1b-pp.css';
import '../../css/d/d222xb8sh.css';
import '../../css/i/i6kd6fg6p.css';
import '../../css/p/piq_fxbwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="l3usnub1z wm-shadow"/><path class="zugla8dok"/><path class="q73a1b-pp"/><path class="d222xb8sh"/><path class="i6kd6fg6p"/><path class="piq_fxbwl"/></g>`,
		"fallback": "withicons-retro:pear",
	});
}

export default Component;
