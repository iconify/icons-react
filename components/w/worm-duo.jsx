import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j6m1zeb8u.css';
import '../../css/x/xu8qj5_eo.css';
import '../../css/m/m--nk_bbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j6m1zeb8u wm-k"/><path class="wm-k xu8qj5_eo"/><circle class="m--nk_bbm wm-k"/></g>`,
		"fallback": "withicons:worm-duo",
	});
}

export default Component;
