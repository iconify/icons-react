import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/czvnkhjpg.css';
import '../../css/e/ep57owtiq.css';
import '../../css/d/dg2gcmbun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="czvnkhjpg wm-k"/><path class="ep57owtiq wm-k"/><path class="dg2gcmbun wm-k"/></g>`,
		"fallback": "withicons:plumbob-duo",
	});
}

export default Component;
