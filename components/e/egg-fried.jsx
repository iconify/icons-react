import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/e1bjg5buu.css';
import '../../css/x/xg7u2bcbr.css';
import '../../css/o/ogwopennl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="e1bjg5buu wm-k"/><path class="wm-a xg7u2bcbr"/><path class="ogwopennl wm-k"/></g>`,
		"fallback": "withicons-bauhaus:egg-fried",
	});
}

export default Component;
