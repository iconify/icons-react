import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/u0e806b3q.css';
import '../../css/f/f2tz4zbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="u0e806b3q"/><path class="f2tz4zbpz"/></g>`,
		"fallback": "kubai-line:tag",
	});
}

export default Component;
