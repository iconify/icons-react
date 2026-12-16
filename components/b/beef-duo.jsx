import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c_lkmuk0f.css';
import '../../css/w/w52kwmr0c.css';
import '../../css/j/jnxrsmxwr.css';
import '../../css/c/cddh9ri-b.css';
import '../../css/a/a0ihfo1gv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c_lkmuk0f wm-k"/><path class="w52kwmr0c wm-k"/><path class="jnxrsmxwr wm-k"/><path class="cddh9ri-b wm-k"/><path class="a0ihfo1gv wm-k"/></g>`,
		"fallback": "withicons:beef-duo",
	});
}

export default Component;
