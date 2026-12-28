import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/flhk9xbxm.css';
import '../../css/o/oy_apiq6z.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="flhk9xbxm"/><path class="oy_apiq6z"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:atom-ai",
	});
}

export default Component;
