import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rvgwm-i9s.css';
import '../../css/d/d-14s260m.css';
import '../../css/m/mwfiol2dj.css';
import '../../css/z/zs3id2b8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rvgwm-i9s"/><path class="d-14s260m"/><path class="mwfiol2dj"/><path class="zs3id2b8k"/></g>`,
		"fallback": "kineticons:gallery-horizontal-filled",
	});
}

export default Component;
