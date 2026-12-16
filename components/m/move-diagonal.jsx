import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/v3qfh3u1k.css';
import '../../css/d/dj9kdxgyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="v3qfh3u1k"/><path class="dj9kdxgyp"/></g>`,
		"fallback": "withicons-retro:move-diagonal",
	});
}

export default Component;
