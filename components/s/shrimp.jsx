import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o3mrn2bsr.css';
import '../../css/h/h61ry15sb.css';
import '../../css/w/wi_kmke5t.css';
import '../../css/y/yp1-n6byu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o3mrn2bsr wm-k"/><path class="h61ry15sb wm-k"/><circle class="wi_kmke5t"/><path class="wm-a yp1-n6byu"/></g>`,
		"fallback": "withicons:shrimp",
	});
}

export default Component;
