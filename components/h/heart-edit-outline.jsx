import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/icxgtiblu.css';
import '../../css/m/md13mmb0u.css';
import '../../css/s/syt0ru8mc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="icxgtiblu"/><path class="md13mmb0u"/><path class="syt0ru8mc"/></g>`,
		"fallback": "fmicon:heart-edit-outline",
	});
}

export default Component;
