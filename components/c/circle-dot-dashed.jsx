import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ud72dob0u.css';
import '../../css/r/rl0qqfcde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ud72dob0u"/><path class="rl0qqfcde"/></g>`,
		"fallback": "kubai-line:circle-dot-dashed",
	});
}

export default Component;
