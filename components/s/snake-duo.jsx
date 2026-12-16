import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l-ek-eb7w.css';
import '../../css/l/lh5bw4byl.css';
import '../../css/d/d0sxy65na.css';
import '../../css/s/s47oevbsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l-ek-eb7w wm-k"/><path class="lh5bw4byl wm-a"/><path class="d0sxy65na wm-k"/><path class="s47oevbsy wm-a"/></g>`,
		"fallback": "withicons:snake-duo",
	});
}

export default Component;
