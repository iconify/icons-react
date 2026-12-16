import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v2veef3mu.css';
import '../../css/q/q9bni3njm.css';
import '../../css/h/hq3dsjfnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v2veef3mu"/><circle class="q9bni3njm"/><path class="hq3dsjfnl wm-a"/></g>`,
		"fallback": "withicons:snake",
	});
}

export default Component;
