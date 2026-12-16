import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vp3_m3b5w.css';
import '../../css/k/kp46a-bfm.css';
import '../../css/i/ic6h_cb3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vp3_m3b5w"/><path class="kp46a-bfm wm-a"/><path class="ic6h_cb3e wm-a"/></g>`,
		"fallback": "withicons:file-badge",
	});
}

export default Component;
