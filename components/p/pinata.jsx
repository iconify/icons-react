import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vn1smsbuk.css';
import '../../css/q/qktzl3bpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vn1smsbuk wm-k"/><path class="qktzl3bpm wm-a"/></g>`,
		"fallback": "withicons:pinata",
	});
}

export default Component;
