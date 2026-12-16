import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zc3svkblt.css';
import '../../css/c/cp1lcdkwh.css';
import '../../css/j/j-yl_ndvu.css';
import '../../css/w/wk-nytgau.css';
import '../../css/q/qx5gwhboa.css';
import '../../css/i/ioz4y_76q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow zc3svkblt"/><path class="cp1lcdkwh"/><path class="j-yl_ndvu"/><path class="wk-nytgau"/><path class="qx5gwhboa"/><path class="ioz4y_76q"/></g>`,
		"fallback": "withicons-retro:badge-help",
	});
}

export default Component;
