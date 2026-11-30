import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s2m7hvi_v.css';
import '../../css/w/wvfa_1nhk.css';
import '../../css/l/lu6qd2btp.css';
import '../../css/p/p79ql8b_d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s2m7hvi_v"/><path class="wvfa_1nhk"/><path class="lu6qd2btp"/><path class="p79ql8b_d"/></g>`,
		"fallback": "kineticons:toothbrush-duotone",
	});
}

export default Component;
