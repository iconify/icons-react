import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/i2f-kfcsg.css';
import '../../css/q/qrtpvubvb.css';
import '../../css/f/fccvhqb4p.css';
import '../../css/b/b-vot4b7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="i2f-kfcsg wm-shadow"/><path class="qrtpvubvb wm-k"/><path class="fccvhqb4p wm-k"/><path class="b-vot4b7d wm-k"/></g>`,
		"fallback": "withicons-retro:broom",
	});
}

export default Component;
