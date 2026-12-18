import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ut0n9obgi.css';
import '../../css/c/cltyopbnz.css';
import '../../css/q/qezu0uycz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ut0n9obgi"/><path class="cltyopbnz"/><path class="qezu0uycz"/></g>`,
		"fallback": "kubai-line:apple",
	});
}

export default Component;
