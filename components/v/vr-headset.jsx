import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rrkeadcpt.css';
import '../../css/d/d5i62xbti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rrkeadcpt wm-k"/><path class="d5i62xbti wm-a"/></g>`,
		"fallback": "withicons:vr-headset",
	});
}

export default Component;
