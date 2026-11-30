import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lqod10b_u.css';
import '../../css/i/i4bnfuiem.css';
import '../../css/l/l579irbip.css';
import '../../css/j/jin38zbxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lqod10b_u"/><path class="i4bnfuiem"/><path class="l579irbip"/><path class="jin38zbxx"/></g>`,
		"fallback": "kineticons:crop-duotone",
	});
}

export default Component;
