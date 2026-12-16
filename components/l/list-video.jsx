import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/d_-5ojb1o.css';
import '../../css/e/e9r_mgvlk.css';
import '../../css/k/kcheywbbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="d_-5ojb1o wm-shadow"/><path class="e9r_mgvlk"/><path class="kcheywbbs"/></g>`,
		"fallback": "withicons-retro:list-video",
	});
}

export default Component;
