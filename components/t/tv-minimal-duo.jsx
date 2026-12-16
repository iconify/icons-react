import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q7pwbmegm.css';
import '../../css/w/wneoubc6n.css';
import '../../css/b/byjar2uyx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q7pwbmegm"/><path class="wm-a wneoubc6n"/><path class="byjar2uyx"/></g>`,
		"fallback": "withicons:tv-minimal-duo",
	});
}

export default Component;
