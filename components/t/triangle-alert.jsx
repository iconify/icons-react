import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bb9grkbya.css';
import '../../css/l/ldcbbnbjk.css';
import '../../css/n/neyu_d6ni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bb9grkbya"/><path class="ldcbbnbjk"/><path class="neyu_d6ni"/></g>`,
		"fallback": "kubai-line:triangle-alert",
	});
}

export default Component;
