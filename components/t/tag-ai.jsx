import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dfb-o511e.css';
import '../../css/f/f2tz4zbpz.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="dfb-o511e"/><path class="f2tz4zbpz"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:tag-ai",
	});
}

export default Component;
