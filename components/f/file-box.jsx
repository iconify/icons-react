import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/t/t20xnac_q.css';
import '../../css/e/ev0y0bcgr.css';
import '../../css/n/nt-s8dbfk.css';
import '../../css/d/d7h5amb5x.css';
import '../../css/m/mjcxe7tyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="t20xnac_q"/><path class="ev0y0bcgr"/><path class="nt-s8dbfk"/><path class="d7h5amb5x"/><path class="mjcxe7tyk"/></g>`,
		"fallback": "withicons-retro:file-box",
	});
}

export default Component;
