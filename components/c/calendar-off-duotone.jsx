import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/l/lw9orzb7l.css';
import '../../css/c/cwu11eb8x.css';
import '../../css/f/f3o9dbbav.css';
import '../../css/y/y78eunbhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="a8cyhwbdj"/><path class="sxs-rfblv"/><path class="lw9orzb7l"/><path class="cwu11eb8x"/><path class="f3o9dbbav"/><path class="y78eunbhj"/></g>`,
		"fallback": "kineticons:calendar-off-duotone",
	});
}

export default Component;
