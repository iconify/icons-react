import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oyuypxszm.css';
import '../../css/c/c6iqdwb7j.css';
import '../../css/b/bglb_-bwd.css';
import '../../css/c/cwyl_4q2j.css';
import '../../css/s/sgioq1pyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="oyuypxszm wm-k"/><path class="c6iqdwb7j wm-k"/><path class="bglb_-bwd wm-s"/><path class="cwyl_4q2j"/><path class="sgioq1pyn wm-s"/></g>`,
		"fallback": "withicons-bauhaus:camera-plus",
	});
}

export default Component;
