import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/sftiy52xz.css';
import '../../css/z/zm8ugobdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="sftiy52xz"/><path class="zm8ugobdn"/></g>`,
		"fallback": "withicons-retro:undo-2",
	});
}

export default Component;
