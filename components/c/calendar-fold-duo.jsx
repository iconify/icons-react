import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/ff7a74brm.css';
import '../../css/m/m-axgf3zk.css';
import '../../css/l/l9tv2muxb.css';
import '../../css/y/ykqnlnbbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ff7a74brm"/><path class="m-axgf3zk wm-a"/><path class="l9tv2muxb"/><path class="wm-a ykqnlnbbe"/></g>`,
		"fallback": "withicons:calendar-fold-duo",
	});
}

export default Component;
