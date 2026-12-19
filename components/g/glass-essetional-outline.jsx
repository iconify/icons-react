import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fgt15yb9p.css';
import '../../css/w/w9alhccul.css';
import '../../css/s/st8wf9byp.css';
import '../../css/h/h4-7gwb0p.css';
import '../../css/d/dr0_4_bzm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fgt15yb9p"/><path class="w9alhccul"/><path class="st8wf9byp"/><path class="h4-7gwb0p"/><path class="dr0_4_bzm"/></g>`,
		"fallback": "fmicon:glass-essetional-outline",
	});
}

export default Component;
