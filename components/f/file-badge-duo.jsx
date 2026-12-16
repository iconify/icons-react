import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c3b96qjhw.css';
import '../../css/k/kp46a-bfm.css';
import '../../css/i/ic6h_cb3e.css';
import '../../css/v/vp3_m3b5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c3b96qjhw"/><path class="kp46a-bfm wm-a"/><path class="ic6h_cb3e wm-a"/><path class="vp3_m3b5w"/></g>`,
		"fallback": "withicons:file-badge-duo",
	});
}

export default Component;
