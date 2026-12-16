import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/cv8mayrgn.css';
import '../../css/w/wdctvsb4s.css';
import '../../css/h/hy9g2mb-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="cv8mayrgn wm-k"/><path class="wdctvsb4s wm-a"/><path class="hy9g2mb-q"/></g>`,
		"fallback": "withicons-bauhaus:peach",
	});
}

export default Component;
