import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tdxvynb7e.css';
import '../../css/e/e791gd7gc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tdxvynb7e"/><path class="e791gd7gc"/></g>`,
		"fallback": "kubai-line:moon-star",
	});
}

export default Component;
