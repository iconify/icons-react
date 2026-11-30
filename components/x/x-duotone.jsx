import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/ba87ghuow.css';
import '../../css/f/fzqbn6bam.css';
import '../../css/j/jgivm2ram.css';
import '../../css/h/hxor6ub5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ba87ghuow"/><path class="fzqbn6bam"/><path class="jgivm2ram"/><path class="hxor6ub5e"/></g>`,
		"fallback": "kineticons:x-duotone",
	});
}

export default Component;
